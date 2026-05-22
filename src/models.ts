export interface Amount {
  value: string;
  currency: string;
}

export interface AvailableBalance {
  value: string;
  currency: string;
}

// Account Inquiry
export interface AdditionalInfoInquiryAccount {
  sourceAccount: string;
}

export interface ExternalAccountInquiryRequest {
  beneficiaryBankCode: string;
  beneficiaryAccountNo: string;
  partnerReferenceNo: string;
  additionalInfo?: AdditionalInfoInquiryAccount;
}

export interface AdditionalInfoResponse {
  status: string;
  message: string;
}

export interface ExternalAccountInquiryResponse {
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

// Transfer Inter-Bank
export interface AdditionalInfoTransferInterBank {
  instructDate: string;
  transactionDescription: string;
  callbackUrl: string;
}

export interface TransferInterBankRequest {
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

export interface AdditionalInfoTransferInterBankResponse {
  beneficiaryAccountName: string;
  beneficiaryBankName: string;
  instructDate: string;
  transactionDescription: string;
  callbackUrl: string;
  latestTransactionStatus: string;
  transactionStatusDesc: string;
}

export interface TransferInterBankResponse {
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

// Status Transfer
export interface StatusTransferRequest {
  originalPartnerReferenceNo: string;
  originalReferenceNo: string;
  serviceCode: string;
}

export interface AdditionalInfoStatusTransferResponse {
  beneficiaryAccountName: string;
  beneficiaryBankName: string;
  transactionDescription: string;
  callbackUrl: string;
  transactionStatusDate: string;
}

export interface StatusTransferResponse {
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

// Inquiry Balance
export interface InquiryBalanceRequest {
  accountNo: string;
}

export interface AccountInfos {
  balanceType: string;
  amount: Amount;
  availableBalance: AvailableBalance;
  status: string;
}

export interface InquiryBalanceResponse {
  responseCode: string;
  responseMessage: string;
  accountNo: string;
  accountInfos: AccountInfos[];
}

// History List
export interface AdditionalHistoryListRequest {
  accountNo: string;
}

export interface HistoryListRequest {
  fromDateTime: string;
  toDateTime: string;
  additionalInfo?: AdditionalHistoryListRequest;
}

export interface SourceOfFunds {
  source: string;
}

export interface AdditionalInfoDetailData {
  debitCredit: string;
}

export interface DetailData {
  dateTime: string;
  amount: Amount;
  remark: string;
  sourceOfFunds: SourceOfFunds[];
  status: string;
  type: string;
  additionalInfo?: AdditionalInfoDetailData;
}

export interface AdditionalInfoHistoryListResponse {
  accountNo: string;
  fromDateTime: string;
  toDateTime: string;
  message: string;
}

export interface HistoryListResponse {
  responseCode: string;
  responseMessage: string;
  detailData: DetailData[];
  additionalInfo?: AdditionalInfoHistoryListResponse;
}

// Customer Topup
export interface AdditionalInfoCustomerTopupRequest {
  sourceAccount: string;
  platformCode: string;
  instructDate: string;
  beneficiaryEmail: string;
  transactionDescription: string;
  callbackUrl: string;
}

export interface CustomerTopupRequest {
  partnerReferenceNo: string;
  customerNumber: string;
  amount: Amount;
  transactionDate: string;
  additionalInfo?: AdditionalInfoCustomerTopupRequest;
}

export interface AdditionalInfoCustomerTopup {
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

export interface CustomerTopupResponse {
  responseCode: string;
  responseMessage: string;
  referenceNo: string;
  partnerReferenceNo: string;
  customerNumber: string;
  amount: Amount;
  additionalInfo?: AdditionalInfoCustomerTopup;
}

// Customer Topup Status
export interface CustomerTopupStatusRequest {
  originalPartnerReferenceNo: string;
  originalReferenceNo: string;
  serviceCode: string;
}

export interface AdditionalInfoTopupStatus {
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

export interface CustomerTopupStatusResponse {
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

// Bill Inquiry
export interface AdditionalInfoBillInquiry {
  billerCode: string;
  sourceAccount: string;
}

export interface BillInquiryRequest {
  partnerReferenceNo: string;
  partnerServiceId: string;
  customerNo: string;
  virtualAccountNo: string;
  additionalInfo?: AdditionalInfoBillInquiry;
}

export interface VirtualAccountData {
  partnerServiceId: string;
  customerNo: string;
  virtualAccountNo: string;
  virtualAccountName: string;
  totalAmount: Amount;
  virtualAccountTrxType: string;
  partnerReferenceNo: string;
}

export interface AdditionalInfoBillInquiryResponse {
  billerCode: string;
  sourceAccount: string;
  status: string;
  message: string;
}

export interface BillInquiryResponse {
  responseCode: string;
  responseMessage: string;
  virtualAccountData?: VirtualAccountData;
  additionalInfo?: AdditionalInfoBillInquiryResponse;
}

// Bill Payment
export interface AdditionalInfoBillPayment {
  billerCode: string;
  instructDate: string;
  callbackUrl: string;
}

export interface BillPaymentRequest {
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

export interface VirtualAccountDataBillPayment {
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

export interface AdditionalInfoBillPaymentResponse {
  billerCode: string;
  instructDate: string;
  callbackUrl: string;
  status: string;
  message: string;
}

export interface BillPaymentResponse {
  responseCode: string;
  responseMessage: string;
  virtualAccountData?: VirtualAccountDataBillPayment;
  additionalInfo?: AdditionalInfoBillPaymentResponse;
}
