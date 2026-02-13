import { apiFetch } from '@nrdy-marketing-engine/api-fetch';

const requestUrl = (params) => `/v1/contact/requests?${new URLSearchParams(params).toString()}`;

const patchContactRequest = ({
  body,
  ...requestParams
}: {
  body: any;
  correlationId: string;
  phoneNumber: string;
}) => {
  const url = requestUrl(requestParams);

  return apiFetch(url, { method: 'PATCH', body: JSON.stringify(body) }).then((json) => json.data);
};

export default patchContactRequest;
