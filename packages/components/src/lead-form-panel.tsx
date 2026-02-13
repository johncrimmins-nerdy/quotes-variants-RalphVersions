'use client';

import { FormContext } from '@nrdy-marketing-engine/form-context';
import Form from '@nrdy-marketing-engine/form-wizard/src/form';
import { useNspContext } from '@nrdy-marketing-engine/nsp/src/nsp-context';

export interface LeadFormPanelProps {
  _modelApiKey?: 'nme_lead_form_panel';
}

function LeadFormPanel({}: LeadFormPanelProps) {
  const { leadForm } = useNspContext();

  return (
    <>
      <FormContext.Provider value={leadForm}>
        <Form steps={leadForm?.steps} />
      </FormContext.Provider>
    </>
  );
}

export default LeadFormPanel;
