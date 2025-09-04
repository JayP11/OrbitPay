module orbitpay::payroll_manager {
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
    const E_PAYROLL_NOT_FOUND: u64 = 3;
    const E_INVALID_AMOUNT: u64 = 4;
    const E_PAYROLL_ALREADY_EXECUTED: u64 = 5;

    // Structs
    struct PayrollRun has key {
        id: u64,
        creator: address,
        total_amount: u64,
        recipient_count: u64,
        status: u8, // 0: Created, 1: Approved, 2: Executed, 3: Cancelled
        created_at: u64,
        executed_at: u64,
        recipients: vector<address>,
        amounts: vector<u64>,
        metadata: String,
    }

    struct PayrollManager has key {
        payrolls: Table<u64, PayrollRun>,
        next_payroll_id: u64,
        admin: address,
        payroll_created_events: EventHandle<PayrollCreatedEvent>,
        payroll_executed_events: EventHandle<PayrollExecutedEvent>,
    }

    // Events
    struct PayrollCreatedEvent has store, drop {
        payroll_id: u64,
        creator: address,
        total_amount: u64,
        recipient_count: u64,
        timestamp: u64,
    }

    struct PayrollExecutedEvent has store, drop {
        payroll_id: u64,
        executor: address,
        total_amount: u64,
        recipient_count: u64,
        timestamp: u64,
    }

    // Initialize the PayrollManager
    public entry fun initialize(admin: &signer) {
        let admin_addr = signer::address_of(admin);
        
        move_to(admin, PayrollManager {
            payrolls: table::new(),
            next_payroll_id: 1,
            admin: admin_addr,
            payroll_created_events: account::new_event_handle<PayrollCreatedEvent>(admin),
            payroll_executed_events: account::new_event_handle<PayrollExecutedEvent>(admin),
        });
    }

    // Create a new payroll run
    public entry fun create_payroll(
        creator: &signer,
        recipients: vector<address>,
        amounts: vector<u64>,
        metadata: String,
    ) acquires PayrollManager {
        let creator_addr = signer::address_of(creator);
        let payroll_manager = borrow_global_mut<PayrollManager>(@orbitpay);
        
        let total_amount = 0;
        let i = 0;
        let len = vector::length(&amounts);
        while (i < len) {
            total_amount = total_amount + *vector::borrow(&amounts, i);
            i = i + 1;
        };

        let payroll_id = payroll_manager.next_payroll_id;
        let current_time = timestamp::now_seconds();

        let payroll = PayrollRun {
            id: payroll_id,
            creator: creator_addr,
            total_amount,
            recipient_count: vector::length(&recipients),
            status: 0, // Created
            created_at: current_time,
            executed_at: 0,
            recipients,
            amounts,
            metadata,
        };

        table::add(&mut payroll_manager.payrolls, payroll_id, payroll);
        payroll_manager.next_payroll_id = payroll_manager.next_payroll_id + 1;

        // Emit event
        event::emit_event(&mut payroll_manager.payroll_created_events, PayrollCreatedEvent {
            payroll_id,
            creator: creator_addr,
            total_amount,
            recipient_count: vector::length(&recipients),
            timestamp: current_time,
        });
    }

    // Execute a payroll run
    public entry fun execute_payroll(
        executor: &signer,
        payroll_id: u64,
    ) acquires PayrollManager {
        let executor_addr = signer::address_of(executor);
        let payroll_manager = borrow_global_mut<PayrollManager>(@orbitpay);
        
        assert!(payroll_manager.admin == executor_addr, E_NOT_AUTHORIZED);
        
        let payroll = table::borrow_mut(&mut payroll_manager.payrolls, payroll_id);
        assert!(payroll.status == 1, E_PAYROLL_NOT_FOUND); // Must be approved
        
        payroll.status = 2; // Executed
        payroll.executed_at = timestamp::now_seconds();

        // Emit event
        event::emit_event(&mut payroll_manager.payroll_executed_events, PayrollExecutedEvent {
            payroll_id,
            executor: executor_addr,
            total_amount: payroll.total_amount,
            recipient_count: payroll.recipient_count,
            timestamp: payroll.executed_at,
        });
    }

    // View functions
    public fun get_payroll(payroll_id: u64): PayrollRun acquires PayrollManager {
        *table::borrow(&borrow_global<PayrollManager>(@orbitpay).payrolls, payroll_id)
    }

    public fun get_payroll_count(): u64 acquires PayrollManager {
        borrow_global<PayrollManager>(@orbitpay).next_payroll_id - 1
    }
}
