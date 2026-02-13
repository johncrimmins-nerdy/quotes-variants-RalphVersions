export interface UserContract {
  body: string;
  contract_type: ContractType;
  sign_date?: Date;
  signed: boolean;
  signed_at_ip?: string;
  title: string;
  uuid: string;
}

export type ContractType = 'tou' | 'ecom_consent';
