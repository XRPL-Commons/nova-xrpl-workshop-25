import chalk from "chalk";
import { Client, convertStringToHex, Payment, xrpToDrops } from "xrpl";

export async function payment() {
    // Hey developer! 👋
    // We didn't have the time to complete the workshop, so as promised, here is the code!

    // Step 1: Create a client and connect to the testnet (the websocket URL are available in the XRP Faucets page)
    const client = new Client("wss://s.altnet.rippletest.net:51233");

    await client.connect();

    // Step 2: Fund two wallets (Sender and Receiver) using the built-in faucet method, which is only available on the testnet and devnet networks
    const { wallet: wallet1, balance: balance1 } = await client.fundWallet();
    console.log(chalk.blue("Wallet 1 address: ", wallet1.address));
    console.log(chalk.yellow("Wallet 1 balance: ", balance1, "XRP"));

    const { wallet: wallet2, balance: balance2 } = await client.fundWallet();
    console.log(chalk.blue("Wallet 2 address: ", wallet2.address));
    console.log(chalk.yellow("Wallet 2 balance: ", balance2, "XRP"));

    // Step 3: Create a Payment transaction from Wallet 1 to Wallet 2
    const paymentTx: Payment = {
        TransactionType: "Payment",
        Account: wallet1.address,
        Amount: xrpToDrops("1"),
        Destination: wallet2.address
    };

    // Step 4: Submit the transaction to the XRP Ledger
    const paymentTxResult = await client.submitAndWait(paymentTx, { autofill: true, wallet: wallet1 }); // autofill will automatically fill in the missing fields like Fee, Sequence, LastLedgerSequence, etc.

    // Step 5: Check the result of the transaction
    if (paymentTxResult.result.validated) {
        console.log(chalk.green("Payment succeeded ✅ - Hash: ", paymentTxResult.result.hash));
    } else {
        console.log(chalk.red("Payment failed ❌ - Result:", paymentTxResult.result.meta));
    }

    // Very simple right? 
    // Now "npm start" in your terminal to run the code 😄

    // Copy the hash and paste it into testnet.xrpl.org to see the transaction details! 🔍
    
    // If you have any questions, feel free to reach out at: mathis@xrpl-commons.org 📩

    await client.disconnect();
}
