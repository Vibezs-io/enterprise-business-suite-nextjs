import { NextRequest, NextResponse } from 'next/server';
import { AccountingEngine } from '@/lib/accounting/AccountingEngine';

const accountingEngine = new AccountingEngine();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data } = body;

    switch (action) {
      case 'record_transaction':
        const txnId = await accountingEngine.recordTransaction(data);
        return NextResponse.json({ success: true, transactionId: txnId });

      case 'trial_balance':
        const trialBalance = await accountingEngine.generateTrialBalance();
        return NextResponse.json({ success: true, trialBalance });

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
