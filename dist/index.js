"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  BASE_URL_PROD: () => BASE_URL_PROD,
  BASE_URL_SANDBOX: () => BASE_URL_SANDBOX,
  CHANNEL_ID: () => CHANNEL_ID,
  Client: () => Client,
  DEFAULT_BASE_URL: () => DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT: () => DEFAULT_TIMEOUT,
  ENDPOINT_ACCOUNT_INQUIRY: () => ENDPOINT_ACCOUNT_INQUIRY,
  ENDPOINT_BILL_INQUIRY: () => ENDPOINT_BILL_INQUIRY,
  ENDPOINT_BILL_PAYMENT: () => ENDPOINT_BILL_PAYMENT,
  ENDPOINT_CUSTOMER_TOPUP: () => ENDPOINT_CUSTOMER_TOPUP,
  ENDPOINT_CUSTOMER_TOPUP_STATUS: () => ENDPOINT_CUSTOMER_TOPUP_STATUS,
  ENDPOINT_HISTORY_LIST: () => ENDPOINT_HISTORY_LIST,
  ENDPOINT_INQUIRY_BALANCE: () => ENDPOINT_INQUIRY_BALANCE,
  ENDPOINT_INQUIRY_STATUS: () => ENDPOINT_INQUIRY_STATUS,
  ENDPOINT_TRANSFER_INTERBANK: () => ENDPOINT_TRANSFER_INTERBANK,
  SnapError: () => SnapError,
  VERSION: () => VERSION,
  isApiError: () => isApiError,
  isAuthenticationError: () => isAuthenticationError,
  isNotFoundError: () => isNotFoundError,
  isServerError: () => isServerError,
  isValidationError: () => isValidationError,
  userAgent: () => userAgent
});
module.exports = __toCommonJS(index_exports);

// src/client.ts
var crypto = __toESM(require("crypto"));
var https = __toESM(require("https"));

// src/constants.ts
var BASE_URL_SANDBOX = "https://sendme-sandbox.faspay.co.id";
var BASE_URL_PROD = "https://sendme.faspay.co.id";
var ENDPOINT_TRANSFER_INTERBANK = "/account/v1.0/transfer-interbank";
var ENDPOINT_ACCOUNT_INQUIRY = "/account/v1.0/account-inquiry-external";
var ENDPOINT_INQUIRY_STATUS = "/account/v1.0/transfer/status";
var ENDPOINT_INQUIRY_BALANCE = "/account/v1.0/balance-inquiry";
var ENDPOINT_HISTORY_LIST = "/account/v1.0/transaction-history-list";
var ENDPOINT_CUSTOMER_TOPUP = "/account/v1.0/emoney/topup";
var ENDPOINT_CUSTOMER_TOPUP_STATUS = "/account/v1.0/emoney/topup-status";
var ENDPOINT_BILL_INQUIRY = "/account/v1.0/transfer-va/inquiry-intrabank";
var ENDPOINT_BILL_PAYMENT = "/account/v1.0/transfer-va/payment-intrabank";
var DEFAULT_TIMEOUT = 3e4;
var DEFAULT_BASE_URL = "https://account-dev.faspay.co.id";
var CHANNEL_ID = "88001";

// src/version.ts
var VERSION = "1.0.0";
function userAgent() {
  return `FaspaySendMeSnapTS/${VERSION}`;
}

// src/client.ts
var Client = class {
  constructor(partnerId, privateKeyPem, sslCertPem, options) {
    this.partnerId = partnerId;
    this.privateKey = typeof privateKeyPem === "string" ? privateKeyPem : privateKeyPem.toString("utf-8");
    this.baseURL = DEFAULT_BASE_URL;
    this.environment = "sandbox";
    this.timeout = options?.timeout ?? DEFAULT_TIMEOUT;
    if (options?.httpsAgent) {
      this.httpsAgent = options.httpsAgent;
    } else if (sslCertPem) {
      const cert = typeof sslCertPem === "string" ? sslCertPem : sslCertPem.toString("utf-8");
      this.httpsAgent = new https.Agent({ ca: cert });
    }
  }
  setEnv(envType) {
    if (envType === "sandbox") {
      this.baseURL = BASE_URL_SANDBOX;
      this.environment = "sandbox";
    } else if (envType === "prod") {
      this.baseURL = BASE_URL_PROD;
      this.environment = "prod";
    } else {
      throw new Error('Invalid env type. Use "sandbox" or "prod".');
    }
  }
  generateSignature(httpMethod, endpointUrl, requestBody, timestamp) {
    const minifiedBody = requestBody.replace(/\\\//g, "/");
    const bodyHash = crypto.createHash("sha256").update(minifiedBody).digest("hex");
    const stringToSign = `${httpMethod}:${endpointUrl}:${bodyHash}:${timestamp}`;
    const sign = crypto.createSign("RSA-SHA256");
    sign.update(stringToSign);
    sign.end();
    const signature = sign.sign(this.privateKey, "base64");
    return signature;
  }
  generateRandomNumber() {
    const milliseconds = Date.now();
    const randomNum = Math.floor(Math.random() * 1e3);
    return `${this.partnerId}${milliseconds}${randomNum}`;
  }
  formatTimestamp() {
    const now = /* @__PURE__ */ new Date();
    const offset = -now.getTimezoneOffset();
    const sign = offset >= 0 ? "+" : "-";
    const hours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, "0");
    const minutes = String(Math.abs(offset) % 60).padStart(2, "0");
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hour = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    const sec = String(now.getSeconds()).padStart(2, "0");
    return `${year}-${month}-${day}T${hour}:${min}:${sec}${sign}${hours}:${minutes}`;
  }
  async doRequest(method, path, body) {
    const url = `${this.baseURL}${path}`;
    const jsonBody = JSON.stringify(body);
    const timestamp = this.formatTimestamp();
    const signature = this.generateSignature(method, path, jsonBody, timestamp);
    const headers = {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "User-Agent": userAgent(),
      "X-TIMESTAMP": timestamp,
      "X-SIGNATURE": signature,
      "X-PARTNER-ID": this.partnerId,
      "X-EXTERNAL-ID": this.generateRandomNumber(),
      "CHANNEL-ID": CHANNEL_ID
    };
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);
    try {
      const fetchOptions = {
        method,
        headers,
        body: jsonBody,
        signal: controller.signal
      };
      if (this.httpsAgent) {
        fetchOptions.dispatcher = this.httpsAgent;
      }
      const response = await fetch(url, fetchOptions);
      const responseBody = await response.text();
      let parsed;
      try {
        parsed = JSON.parse(responseBody);
      } catch {
        throw new Error(`Failed to parse response body: ${responseBody}`);
      }
      return parsed;
    } finally {
      clearTimeout(timeoutId);
    }
  }
  // Service methods
  async accountInquiry(request) {
    return this.doRequest("POST", ENDPOINT_ACCOUNT_INQUIRY, request);
  }
  async transferInterBank(request) {
    return this.doRequest("POST", ENDPOINT_TRANSFER_INTERBANK, request);
  }
  async statusTransfer(request) {
    return this.doRequest("POST", ENDPOINT_INQUIRY_STATUS, request);
  }
  async inquiryBalance(request) {
    return this.doRequest("POST", ENDPOINT_INQUIRY_BALANCE, request);
  }
  async historyList(request) {
    return this.doRequest("POST", ENDPOINT_HISTORY_LIST, request);
  }
  async customerTopup(request) {
    return this.doRequest("POST", ENDPOINT_CUSTOMER_TOPUP, request);
  }
  async customerTopupStatus(request) {
    return this.doRequest("POST", ENDPOINT_CUSTOMER_TOPUP_STATUS, request);
  }
  async billInquiry(request) {
    return this.doRequest("POST", ENDPOINT_BILL_INQUIRY, request);
  }
  async billPayment(request) {
    return this.doRequest("POST", ENDPOINT_BILL_PAYMENT, request);
  }
};

// src/errors.ts
var SnapError = class extends Error {
  constructor(statusCode, code, message, details = "") {
    super(
      details ? `Faspay API error (HTTP ${statusCode}, Code: ${code}): ${message} - ${details}` : `Faspay API error (HTTP ${statusCode}, Code: ${code}): ${message}`
    );
    this.name = "SnapError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
};
function isApiError(err) {
  return err instanceof SnapError;
}
function isNotFoundError(err) {
  return err instanceof SnapError && err.statusCode === 404;
}
function isAuthenticationError(err) {
  return err instanceof SnapError && err.statusCode === 401;
}
function isValidationError(err) {
  return err instanceof SnapError && err.statusCode === 400;
}
function isServerError(err) {
  return err instanceof SnapError && err.statusCode >= 500;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BASE_URL_PROD,
  BASE_URL_SANDBOX,
  CHANNEL_ID,
  Client,
  DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT,
  ENDPOINT_ACCOUNT_INQUIRY,
  ENDPOINT_BILL_INQUIRY,
  ENDPOINT_BILL_PAYMENT,
  ENDPOINT_CUSTOMER_TOPUP,
  ENDPOINT_CUSTOMER_TOPUP_STATUS,
  ENDPOINT_HISTORY_LIST,
  ENDPOINT_INQUIRY_BALANCE,
  ENDPOINT_INQUIRY_STATUS,
  ENDPOINT_TRANSFER_INTERBANK,
  SnapError,
  VERSION,
  isApiError,
  isAuthenticationError,
  isNotFoundError,
  isServerError,
  isValidationError,
  userAgent
});
//# sourceMappingURL=index.js.map