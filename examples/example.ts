import * as fs from 'node:fs';
import { Client } from '../src/index';
import type { ExternalAccountInquiryRequest, TransferInterBankRequest } from '../src/index';

async function main() {
  // Step 1: Load the private key and SSL certificate from files
  const privateKey = fs.readFileSync('./certs/enc.key', 'utf-8');
  const sslCert = fs.readFileSync('./certs/faspay.crt', 'utf-8');

  // Step 2: Initialize the client
  const partnerId = '99999'; // Your 5-digit partner ID

  const client = new Client(partnerId, privateKey, sslCert, {
    timeout: 60000, // 60 seconds
  });

  // Step 3: Set the environment (sandbox or prod)
  client.setEnv('sandbox');

  // Step 4: Perform an account inquiry
  const inquiryRequest: ExternalAccountInquiryRequest = {
    beneficiaryBankCode: '008',
    beneficiaryAccountNo: '60004400184',
    partnerReferenceNo: '20250606234037372',
    additionalInfo: {
      sourceAccount: '9920017573',
    },
  };

  try {
    const response = await client.accountInquiry(inquiryRequest);
    console.log('Account inquiry successful!');
    console.log(`Account Name: ${response.beneficiaryAccountName}`);
    console.log(`Account Number: ${response.beneficiaryAccountNo}`);
    console.log(`Bank: ${response.beneficiaryBankName} (${response.beneficiaryBankCode})`);
  } catch (err) {
    console.error('Error performing account inquiry:', err);
  }

  // Step 5: Perform an inter-bank transfer
  const transferRequest: TransferInterBankRequest = {
    partnerReferenceNo: `TRX${Date.now()}`,
    amount: {
      value: '10000.00',
      currency: 'IDR',
    },
    beneficiaryAccountName: 'John Doe',
    beneficiaryAccountNo: '60004400184',
    beneficiaryBankCode: '008',
    beneficiaryEmail: 'john@example.com',
    sourceAccountNo: '9920017573',
    transactionDate: new Date().toISOString(),
    additionalInfo: {
      instructDate: '',
      transactionDescription: 'Payment for services',
      callbackUrl: 'https://your-callback-url.com/callback',
    },
  };

  try {
    const response = await client.transferInterBank(transferRequest);
    console.log('Transfer successful!');
    console.log(`Reference No: ${response.referenceNo}`);
    console.log(`Amount: ${response.amount.value} ${response.amount.currency}`);
  } catch (err) {
    console.error('Error performing transfer:', err);
  }
}

main();
