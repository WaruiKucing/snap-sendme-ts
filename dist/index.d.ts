import * as https from 'node:https';

interface Amount {
    value: string;
    currency: string;
}
interface AvailableBalance {
    value: string;
    currency: string;
}
interface AdditionalInfoInquiryAccount {
    sourceAccount: string;
}
interface ExternalAccountInquiryRequest {
    beneficiaryBankCode: string;
    beneficiaryAccountNo: string;
    partnerReferenceNo: string;
    additionalInfo?: AdditionalInfoInquiryAccount;
}
interface AdditionalInfoResponse {
    status: string;
    message: string;
}
interface ExternalAccountInquiryResponse {
    responseCode?: string;
    responseMessage?: string;
    referenceNo?: string;
    partnerReferenceNo?: string;
    beneficiaryAccountName?: string;
    beneficiaryAccountNo?: string;
    beneficiaryBankCode?: string;
    beneficiaryBankName?: string;
    currency?: string;
    additionalInfo?: AdditionalInfoResponse;
}
interface AdditionalInfoTransferInterBank {
    instructDate: string;
    transactionDescription: string;
    callbackUrl: string;
}
interface TransferInterBankRequest {
    partnerReferenceNo: string;
    amount: Amount;
    beneficiaryAccountName: string;
    beneficiaryAccountNo: string;
    beneficiaryBankCode: string;
    beneficiaryEmail: string;
    sourceAccountNo: string;
    transactionDate: string;
    additionalInfo?: AdditionalInfoTransferInterBank;
}
interface AdditionalInfoTransferInterBankResponse {
    beneficiaryAccountName: string;
    beneficiaryBankName: string;
    instructDate: string;
    transactionDescription: string;
    callbackUrl: string;
    latestTransactionStatus: string;
    transactionStatusDesc: string;
}
interface TransferInterBankResponse {
    responseCode: string;
    responseMessage: string;
    referenceNo: string;
    partnerReferenceNo: string;
    amount: Amount;
    beneficiaryAccountNo: string;
    beneficiaryBankCode: string;
    sourceAccountNo: string;
    additionalInfo?: AdditionalInfoTransferInterBankResponse;
}
interface StatusTransferRequest {
    originalPartnerReferenceNo: string;
    originalReferenceNo: string;
    serviceCode: string;
}
interface AdditionalInfoStatusTransferResponse {
    beneficiaryAccountName: string;
    beneficiaryBankName: string;
    transactionDescription: string;
    callbackUrl: string;
    transactionStatusDate: string;
}
interface StatusTransferResponse {
    responseCode: string;
    responseMessage: string;
    originalReferenceNo: string;
    originalPartnerReferenceNo: string;
    serviceCode: string;
    transactionDate: string;
    amount: Amount;
    beneficiaryAccountNo: string;
    beneficiaryBankCode: string;
    referenceNumber: string;
    sourceAccountNo: string;
    latestTransactionStatus: string;
    transactionStatusDesc: string;
    additionalInfo?: AdditionalInfoStatusTransferResponse;
}
interface InquiryBalanceRequest {
    accountNo: string;
}
interface AccountInfos {
    balanceType: string;
    amount: Amount;
    availableBalance: AvailableBalance;
    status: string;
}
interface InquiryBalanceResponse {
    responseCode: string;
    responseMessage: string;
    accountNo: string;
    accountInfos: AccountInfos[];
}
interface AdditionalHistoryListRequest {
    accountNo: string;
}
interface HistoryListRequest {
    fromDateTime: string;
    toDateTime: string;
    additionalInfo?: AdditionalHistoryListRequest;
}
interface SourceOfFunds {
    source: string;
}
interface AdditionalInfoDetailData {
    debitCredit: string;
}
interface DetailData {
    dateTime: string;
    amount: Amount;
    remark: string;
    sourceOfFunds: SourceOfFunds[];
    status: string;
    type: string;
    additionalInfo?: AdditionalInfoDetailData;
}
interface AdditionalInfoHistoryListResponse {
    accountNo: string;
    fromDateTime: string;
    toDateTime: string;
    message: string;
}
interface HistoryListResponse {
    responseCode: string;
    responseMessage: string;
    detailData: DetailData[];
    additionalInfo?: AdditionalInfoHistoryListResponse;
}
interface AdditionalInfoCustomerTopupRequest {
    sourceAccount: string;
    platformCode: string;
    instructDate: string;
    beneficiaryEmail: string;
    transactionDescription: string;
    callbackUrl: string;
}
interface CustomerTopupRequest {
    partnerReferenceNo: string;
    customerNumber: string;
    amount: Amount;
    transactionDate: string;
    additionalInfo?: AdditionalInfoCustomerTopupRequest;
}
interface AdditionalInfoCustomerTopup {
    sourceAccount: string;
    platformCode: string;
    beneficiaryEmail: string;
    transactionDate: string;
    instructDate: string;
    transactionDescription: string;
    callbackUrl: string;
    transactionReference: string;
    latestTransactionStatus: string;
    transactionStatusDesc: string;
}
interface CustomerTopupResponse {
    responseCode: string;
    responseMessage: string;
    referenceNo: string;
    partnerReferenceNo: string;
    customerNumber: string;
    amount: Amount;
    additionalInfo?: AdditionalInfoCustomerTopup;
}
interface CustomerTopupStatusRequest {
    originalPartnerReferenceNo: string;
    originalReferenceNo: string;
    serviceCode: string;
}
interface AdditionalInfoTopupStatus {
    sourceAccount: string;
    transactionDate: string;
    platformCode: string;
    platformName: string;
    customerNumber: string;
    customerName: string;
    transactionDescription: string;
    callbackUrl: string;
    transactionStatusDate: string;
}
interface CustomerTopupStatusResponse {
    responseCode: string;
    responseMessage: string;
    originalReferenceNo: string;
    originalPartnerReferenceNo: string;
    serviceCode: string;
    amount: Amount;
    latestTransactionStatus: string;
    transactionStatusDesc: string;
    additionalInfo?: AdditionalInfoTopupStatus;
}
interface AdditionalInfoBillInquiry {
    billerCode: string;
    sourceAccount: string;
}
interface BillInquiryRequest {
    partnerReferenceNo: string;
    partnerServiceId: string;
    customerNo: string;
    virtualAccountNo: string;
    additionalInfo?: AdditionalInfoBillInquiry;
}
interface VirtualAccountData {
    partnerServiceId: string;
    customerNo: string;
    virtualAccountNo: string;
    virtualAccountName: string;
    totalAmount: Amount;
    virtualAccountTrxType: string;
    partnerReferenceNo: string;
}
interface AdditionalInfoBillInquiryResponse {
    billerCode: string;
    sourceAccount: string;
    status: string;
    message: string;
}
interface BillInquiryResponse {
    responseCode: string;
    responseMessage: string;
    virtualAccountData?: VirtualAccountData;
    additionalInfo?: AdditionalInfoBillInquiryResponse;
}
interface AdditionalInfoBillPayment {
    billerCode: string;
    instructDate: string;
    callbackUrl: string;
}
interface BillPaymentRequest {
    partnerReferenceNo: string;
    partnerServiceId: string;
    customerNo: string;
    virtualAccountNo: string;
    virtualAccountName: string;
    sourceAccount: string;
    paidAmount: Amount;
    trxDateTime: string;
    additionalInfo?: AdditionalInfoBillPayment;
}
interface VirtualAccountDataBillPayment {
    partnerReferenceNo: string;
    referenceNo: string;
    partnerServiceId: string;
    customerNo: string;
    virtualAccountNo: string;
    virtualAccountName: string;
    sourceAccount: string;
    paidAmount: Amount;
    trxDateTime: string;
}
interface AdditionalInfoBillPaymentResponse {
    billerCode: string;
    instructDate: string;
    callbackUrl: string;
    status: string;
    message: string;
}
interface BillPaymentResponse {
    responseCode: string;
    responseMessage: string;
    virtualAccountData?: VirtualAccountDataBillPayment;
    additionalInfo?: AdditionalInfoBillPaymentResponse;
}

interface ClientOptions {
    timeout?: number;
    httpsAgent?: https.Agent;
}
declare class Client {
    private environment;
    private baseURL;
    private timeout;
    private partnerId;
    private privateKey;
    private httpsAgent?;
    constructor(partnerId: string, privateKeyPem: string | Buffer, sslCertPem?: string | Buffer | null, options?: ClientOptions);
    setEnv(envType: 'sandbox' | 'prod'): void;
    private generateSignature;
    private generateRandomNumber;
    private formatTimestamp;
    private doRequest;
    accountInquiry(request: ExternalAccountInquiryRequest): Promise<ExternalAccountInquiryResponse>;
    transferInterBank(request: TransferInterBankRequest): Promise<TransferInterBankResponse>;
    statusTransfer(request: StatusTransferRequest): Promise<StatusTransferResponse>;
    inquiryBalance(request: InquiryBalanceRequest): Promise<InquiryBalanceResponse>;
    historyList(request: HistoryListRequest): Promise<HistoryListResponse>;
    customerTopup(request: CustomerTopupRequest): Promise<CustomerTopupResponse>;
    customerTopupStatus(request: CustomerTopupStatusRequest): Promise<CustomerTopupStatusResponse>;
    billInquiry(request: BillInquiryRequest): Promise<BillInquiryResponse>;
    billPayment(request: BillPaymentRequest): Promise<BillPaymentResponse>;
}

declare class SnapError extends Error {
    statusCode: number;
    code: string;
    details: string;
    constructor(statusCode: number, code: string, message: string, details?: string);
}
declare function isApiError(err: unknown): err is SnapError;
declare function isNotFoundError(err: unknown): boolean;
declare function isAuthenticationError(err: unknown): boolean;
declare function isValidationError(err: unknown): boolean;
declare function isServerError(err: unknown): boolean;

declare const BASE_URL_SANDBOX = "https://sendme-sandbox.faspay.co.id";
declare const BASE_URL_PROD = "https://sendme.faspay.co.id";
declare const ENDPOINT_TRANSFER_INTERBANK = "/account/v1.0/transfer-interbank";
declare const ENDPOINT_ACCOUNT_INQUIRY = "/account/v1.0/account-inquiry-external";
declare const ENDPOINT_INQUIRY_STATUS = "/account/v1.0/transfer/status";
declare const ENDPOINT_INQUIRY_BALANCE = "/account/v1.0/balance-inquiry";
declare const ENDPOINT_HISTORY_LIST = "/account/v1.0/transaction-history-list";
declare const ENDPOINT_CUSTOMER_TOPUP = "/account/v1.0/emoney/topup";
declare const ENDPOINT_CUSTOMER_TOPUP_STATUS = "/account/v1.0/emoney/topup-status";
declare const ENDPOINT_BILL_INQUIRY = "/account/v1.0/transfer-va/inquiry-intrabank";
declare const ENDPOINT_BILL_PAYMENT = "/account/v1.0/transfer-va/payment-intrabank";
declare const DEFAULT_TIMEOUT = 30000;
declare const DEFAULT_BASE_URL = "https://account-dev.faspay.co.id";
declare const CHANNEL_ID = "88001";

declare const VERSION = "1.0.0";
declare function userAgent(): string;

export { type AccountInfos, type AdditionalHistoryListRequest, type AdditionalInfoBillInquiry, type AdditionalInfoBillInquiryResponse, type AdditionalInfoBillPayment, type AdditionalInfoBillPaymentResponse, type AdditionalInfoCustomerTopup, type AdditionalInfoCustomerTopupRequest, type AdditionalInfoDetailData, type AdditionalInfoHistoryListResponse, type AdditionalInfoInquiryAccount, type AdditionalInfoResponse, type AdditionalInfoStatusTransferResponse, type AdditionalInfoTopupStatus, type AdditionalInfoTransferInterBank, type AdditionalInfoTransferInterBankResponse, type Amount, type AvailableBalance, BASE_URL_PROD, BASE_URL_SANDBOX, type BillInquiryRequest, type BillInquiryResponse, type BillPaymentRequest, type BillPaymentResponse, CHANNEL_ID, Client, type ClientOptions, type CustomerTopupRequest, type CustomerTopupResponse, type CustomerTopupStatusRequest, type CustomerTopupStatusResponse, DEFAULT_BASE_URL, DEFAULT_TIMEOUT, type DetailData, ENDPOINT_ACCOUNT_INQUIRY, ENDPOINT_BILL_INQUIRY, ENDPOINT_BILL_PAYMENT, ENDPOINT_CUSTOMER_TOPUP, ENDPOINT_CUSTOMER_TOPUP_STATUS, ENDPOINT_HISTORY_LIST, ENDPOINT_INQUIRY_BALANCE, ENDPOINT_INQUIRY_STATUS, ENDPOINT_TRANSFER_INTERBANK, type ExternalAccountInquiryRequest, type ExternalAccountInquiryResponse, type HistoryListRequest, type HistoryListResponse, type InquiryBalanceRequest, type InquiryBalanceResponse, SnapError, type SourceOfFunds, type StatusTransferRequest, type StatusTransferResponse, type TransferInterBankRequest, type TransferInterBankResponse, VERSION, type VirtualAccountData, type VirtualAccountDataBillPayment, isApiError, isAuthenticationError, isNotFoundError, isServerError, isValidationError, userAgent };
