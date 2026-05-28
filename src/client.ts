import * as crypto from 'node:crypto';
import * as https from 'node:https';
import {
  BASE_URL_SANDBOX,
  BASE_URL_PROD,
  DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT,
  CHANNEL_ID,
} from './constants.js';
import { userAgent } from './version.js';
import type {
  ExternalAccountInquiryRequest,
  ExternalAccountInquiryResponse,
  TransferInterBankRequest,
  TransferInterBankResponse,
  StatusTransferRequest,
  StatusTransferResponse,
  InquiryBalanceRequest,
  InquiryBalanceResponse,
  HistoryListRequest,
  HistoryListResponse,
  CustomerTopupRequest,
  CustomerTopupResponse,
  CustomerTopupStatusRequest,
  CustomerTopupStatusResponse,
  BillInquiryRequest,
  BillInquiryResponse,
  BillPaymentRequest,
  BillPaymentResponse,
} from './models.js';
import {
  ENDPOINT_ACCOUNT_INQUIRY,
  ENDPOINT_TRANSFER_INTERBANK,
  ENDPOINT_INQUIRY_STATUS,
  ENDPOINT_INQUIRY_BALANCE,
  ENDPOINT_HISTORY_LIST,
  ENDPOINT_CUSTOMER_TOPUP,
  ENDPOINT_CUSTOMER_TOPUP_STATUS,
  ENDPOINT_BILL_INQUIRY,
  ENDPOINT_BILL_PAYMENT,
} from './constants.js';

export interface ClientOptions {
  timeout?: number;
  httpsAgent?: https.Agent;
}

export class Client {
  private environment: string;
  private baseURL: string;
  private timeout: number;
  private partnerId: string;
  private privateKey: string;
  private httpsAgent?: https.Agent;

  constructor(
    partnerId: string,
    privateKeyPem: string | Buffer,
    sslCertPem?: string | Buffer | null,
    options?: ClientOptions
  ) {
    this.partnerId = partnerId;
    this.privateKey = typeof privateKeyPem === 'string' ? privateKeyPem : privateKeyPem.toString('utf-8');
    this.baseURL = DEFAULT_BASE_URL;
    this.environment = 'sandbox';
    this.timeout = options?.timeout ?? DEFAULT_TIMEOUT;

    if (options?.httpsAgent) {
      this.httpsAgent = options.httpsAgent;
    } else if (sslCertPem) {
      const cert = typeof sslCertPem === 'string' ? sslCertPem : sslCertPem.toString('utf-8');
      this.httpsAgent = new https.Agent({ ca: cert });
    }
  }

  setEnv(envType: 'sandbox' | 'prod'): void {
    if (envType === 'sandbox') {
      this.baseURL = BASE_URL_SANDBOX;
      this.environment = 'sandbox';
    } else if (envType === 'prod') {
      this.baseURL = BASE_URL_PROD;
      this.environment = 'prod';
    } else {
      throw new Error('Invalid env type. Use "sandbox" or "prod".');
    }
  }

  private generateSignature(
    httpMethod: string,
    endpointUrl: string,
    requestBody: string,
    timestamp: string
  ): string {
    // SHA-256 hash of request body (remove escaped slashes like Go does)
    const minifiedBody = requestBody.replace(/\\\//g, '/');
    const bodyHash = crypto.createHash('sha256').update(minifiedBody).digest('hex');

    // Build string to sign: METHOD:PATH:HASH:TIMESTAMP
    const stringToSign = `${httpMethod}:${endpointUrl}:${bodyHash}:${timestamp}`;

    // Sign with RSA SHA-256
    const sign = crypto.createSign('RSA-SHA256');
    sign.update(stringToSign);
    sign.end();

    const signature = sign.sign(this.privateKey, 'base64');
    return signature;
  }

  private generateRandomNumber(): string {
    const milliseconds = Date.now();
    const randomNum = Math.floor(Math.random() * 1000);
    return `${this.partnerId}${milliseconds}${randomNum}`;
  }

  private formatTimestamp(): string {
    const now = new Date();
    const offset = -now.getTimezoneOffset();
    const sign = offset >= 0 ? '+' : '-';
    const hours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0');
    const minutes = String(Math.abs(offset) % 60).padStart(2, '0');

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const sec = String(now.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day}T${hour}:${min}:${sec}${sign}${hours}:${minutes}`;
  }

  private doRequest<T>(method: string, path: string, body: unknown): Promise<T> {
    const jsonBody = JSON.stringify(body);
    const timestamp = this.formatTimestamp();
    const signature = this.generateSignature(method, path, jsonBody, timestamp);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'User-Agent': userAgent(),
      'X-TIMESTAMP': timestamp,
      'X-SIGNATURE': signature,
      'X-PARTNER-ID': this.partnerId,
      'X-EXTERNAL-ID': this.generateRandomNumber(),
      'CHANNEL-ID': CHANNEL_ID,
    };

    const parsedUrl = new URL(`${this.baseURL}${path}`);

    const options: https.RequestOptions = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || 443,
      path: parsedUrl.pathname,
      method,
      headers,
      timeout: this.timeout,
    };

    if (this.httpsAgent) {
      options.agent = this.httpsAgent;
    }

    return new Promise<T>((resolve, reject) => {
      const req = https.request(options, (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => {
          const responseBody = Buffer.concat(chunks).toString('utf-8');
          try {
            resolve(JSON.parse(responseBody) as T);
          } catch {
            reject(new Error(`Failed to parse response body: ${responseBody}`));
          }
        });
      });

      req.on('error', (err) => reject(err));
      req.on('timeout', () => {
        req.destroy();
        reject(new Error('Request timed out'));
      });

      req.write(jsonBody);
      req.end();
    });
  }

  // Service methods

  async accountInquiry(request: ExternalAccountInquiryRequest): Promise<ExternalAccountInquiryResponse> {
    return this.doRequest<ExternalAccountInquiryResponse>('POST', ENDPOINT_ACCOUNT_INQUIRY, request);
  }

  async transferInterBank(request: TransferInterBankRequest): Promise<TransferInterBankResponse> {
    return this.doRequest<TransferInterBankResponse>('POST', ENDPOINT_TRANSFER_INTERBANK, request);
  }

  async statusTransfer(request: StatusTransferRequest): Promise<StatusTransferResponse> {
    return this.doRequest<StatusTransferResponse>('POST', ENDPOINT_INQUIRY_STATUS, request);
  }

  async inquiryBalance(request: InquiryBalanceRequest): Promise<InquiryBalanceResponse> {
    return this.doRequest<InquiryBalanceResponse>('POST', ENDPOINT_INQUIRY_BALANCE, request);
  }

  async historyList(request: HistoryListRequest): Promise<HistoryListResponse> {
    return this.doRequest<HistoryListResponse>('POST', ENDPOINT_HISTORY_LIST, request);
  }

  async customerTopup(request: CustomerTopupRequest): Promise<CustomerTopupResponse> {
    return this.doRequest<CustomerTopupResponse>('POST', ENDPOINT_CUSTOMER_TOPUP, request);
  }

  async customerTopupStatus(request: CustomerTopupStatusRequest): Promise<CustomerTopupStatusResponse> {
    return this.doRequest<CustomerTopupStatusResponse>('POST', ENDPOINT_CUSTOMER_TOPUP_STATUS, request);
  }

  async billInquiry(request: BillInquiryRequest): Promise<BillInquiryResponse> {
    return this.doRequest<BillInquiryResponse>('POST', ENDPOINT_BILL_INQUIRY, request);
  }

  async billPayment(request: BillPaymentRequest): Promise<BillPaymentResponse> {
    return this.doRequest<BillPaymentResponse>('POST', ENDPOINT_BILL_PAYMENT, request);
  }
}
