module orbitpay::prize_manager {
    use std::signer;
    use std::vector;
    use std::string::String;
    use aptos_framework::coin::{Self, Coin};
    use aptos_framework::aptos_coin::AptosCoin;
    use aptos_framework::event::{Self, EventHandle};
    use aptos_framework::account;
    use aptos_framework::timestamp;

    // Error codes
    const E_NOT_AUTHORIZED: u64 = 1;
    const E_INSUFFICIENT_BALANCE: u64 = 2;
    const E_PRIZE_POOL_NOT_FOUND: u64 = 3;
    const E_INVALID_AMOUNT: u64 = 4;
    const E_PRIZE_ALREADY_CLAIMED: u64 = 5;
    const E_PRIZE_POOL_NOT_ACTIVE: u64 = 6;

    // Structs
    struct PrizePool has key {
        id: u64,
        organizer: address,
        total_amount: u64,
        winner_count: u64,
        status: u8, // 0: Created, 1: Active, 2: Completed, 3: Cancelled
        created_at: u64,
        completed_at: u64,
        winners: vector<address>,
        amounts: vector<u64>,
        claimed: vector<bool>,
        metadata: String,
        merkle_root: vector<u8>,
    }

    struct PrizeManager has key {
        prize_pools: Table<u64, PrizePool>,
        next_prize_id: u64,
        admin: address,
        prize_created_events: EventHandle<PrizeCreatedEvent>,
        prize_claimed_events: EventHandle<PrizeClaimedEvent>,
        prize_completed_events: EventHandle<PrizeCompletedEvent>,
    }

    // Events
    struct PrizeCreatedEvent has store, drop {
        prize_id: u64,
        organizer: address,
        total_amount: u64,
        winner_count: u64,
        timestamp: u64,
    }

    struct PrizeClaimedEvent has store, drop {
        prize_id: u64,
        winner: address,
        amount: u64,
        timestamp: u64,
    }

    struct PrizeCompletedEvent has store, drop {
        prize_id: u64,
        organizer: address,
        total_amount: u64,
        claimed_count: u64,
        timestamp: u64,
    }

    // Initialize the PrizeManager
    public entry fun initialize(admin: &signer) {
        let admin_addr = signer::address_of(admin);
        
        move_to(admin, PrizeManager {
            prize_pools: table::new(),
            next_prize_id: 1,
            admin: admin_addr,
            prize_created_events: account::new_event_handle<PrizeCreatedEvent>(admin),
            prize_claimed_events: account::new_event_handle<PrizeClaimedEvent>(admin),
            prize_completed_events: account::new_event_handle<PrizeCompletedEvent>(admin),
        });
    }

    // Create a new prize pool
    public entry fun create_prize_pool(
        organizer: &signer,
        winners: vector<address>,
        amounts: vector<u64>,
        metadata: String,
        merkle_root: vector<u8>,
    ) acquires PrizeManager {
        let organizer_addr = signer::address_of(organizer);
        let prize_manager = borrow_global_mut<PrizeManager>(@orbitpay);
        
        let total_amount = 0;
        let i = 0;
        let len = vector::length(&amounts);
        while (i < len) {
            total_amount = total_amount + *vector::borrow(&amounts, i);
            i = i + 1;
        };

        let prize_id = prize_manager.next_prize_id;
        let current_time = timestamp::now_seconds();
        let winner_count = vector::length(&winners);

        // Initialize claimed array with false values
        let claimed = vector::empty();
        i = 0;
        while (i < winner_count) {
            vector::push_back(&mut claimed, false);
            i = i + 1;
        };

        let prize_pool = PrizePool {
            id: prize_id,
            organizer: organizer_addr,
            total_amount,
            winner_count,
            status: 1, // Active
            created_at: current_time,
            completed_at: 0,
            winners,
            amounts,
            claimed,
            metadata,
            merkle_root,
        };

        table::add(&mut prize_manager.prize_pools, prize_id, prize_pool);
        prize_manager.next_prize_id = prize_manager.next_prize_id + 1;

        // Emit event
        event::emit_event(&mut prize_manager.prize_created_events, PrizeCreatedEvent {
            prize_id,
            organizer: organizer_addr,
            total_amount,
            winner_count,
            timestamp: current_time,
        });
    }

    // Claim a prize
    public entry fun claim_prize(
        winner: &signer,
        prize_id: u64,
        winner_index: u64,
    ) acquires PrizeManager {
        let winner_addr = signer::address_of(winner);
        let prize_manager = borrow_global_mut<PrizeManager>(@orbitpay);
        
        let prize_pool = table::borrow_mut(&mut prize_manager.prize_pools, prize_id);
        assert!(prize_pool.status == 1, E_PRIZE_POOL_NOT_ACTIVE);
        assert!(winner_index < prize_pool.winner_count, E_PRIZE_POOL_NOT_FOUND);
        assert!(*vector::borrow(&prize_pool.winners, winner_index) == winner_addr, E_NOT_AUTHORIZED);
        assert!(!*vector::borrow(&prize_pool.claimed, winner_index), E_PRIZE_ALREADY_CLAIMED);
        
        let amount = *vector::borrow(&prize_pool.amounts, winner_index);
        
        // Mark as claimed
        vector::borrow_mut(&mut prize_pool.claimed, winner_index) = true;
        
        // Emit event
        event::emit_event(&mut prize_manager.prize_claimed_events, PrizeClaimedEvent {
            prize_id,
            winner: winner_addr,
            amount,
            timestamp: timestamp::now_seconds(),
        });
    }

    // Complete a prize pool (mark as completed)
    public entry fun complete_prize_pool(
        organizer: &signer,
        prize_id: u64,
    ) acquires PrizeManager {
        let organizer_addr = signer::address_of(organizer);
        let prize_manager = borrow_global_mut<PrizeManager>(@orbitpay);
        
        let prize_pool = table::borrow_mut(&mut prize_manager.prize_pools, prize_id);
        assert!(prize_pool.organizer == organizer_addr, E_NOT_AUTHORIZED);
        assert!(prize_pool.status == 1, E_PRIZE_POOL_NOT_FOUND);
        
        prize_pool.status = 2; // Completed
        prize_pool.completed_at = timestamp::now_seconds();

        // Count claimed prizes
        let claimed_count = 0;
        let i = 0;
        while (i < prize_pool.winner_count) {
            if (*vector::borrow(&prize_pool.claimed, i)) {
                claimed_count = claimed_count + 1;
            };
            i = i + 1;
        };

        // Emit event
        event::emit_event(&mut prize_manager.prize_completed_events, PrizeCompletedEvent {
            prize_id,
            organizer: organizer_addr,
            total_amount: prize_pool.total_amount,
            claimed_count,
            timestamp: prize_pool.completed_at,
        });
    }

    // View functions
    public fun get_prize_pool(prize_id: u64): PrizePool acquires PrizeManager {
        *table::borrow(&borrow_global<PrizeManager>(@orbitpay).prize_pools, prize_id)
    }

    public fun get_prize_count(): u64 acquires PrizeManager {
        borrow_global<PrizeManager>(@orbitpay).next_prize_id - 1
    }

    public fun is_prize_claimed(prize_id: u64, winner_index: u64): bool acquires PrizeManager {
        let prize_pool = table::borrow(&borrow_global<PrizeManager>(@orbitpay).prize_pools, prize_id);
        *vector::borrow(&prize_pool.claimed, winner_index)
    }
}
