import getAudiencePath from '.';

describe('getAudiencePath', () => {
  it('returns the correct path for a given audience', () => {
    const lead = { sales_nugget_attributes: { audience: 'Test Prep' } };
    expect(getAudiencePath(lead)).toEqual('/test-prep-k12');
  });

  it('prioritizes longer matches', () => {
    const lead = { sales_nugget_attributes: { audience: 'Test Prep - GTP' } };
    expect(getAudiencePath(lead)).toEqual('/test-prep-gtp');
  });

  it('returns an empty string if no audience is found', () => {
    const lead = { sales_nugget_attributes: { audience: 'unknown' } };
    expect(getAudiencePath(lead)).toEqual('');
  });

  it('squashes whitespace', () => {
    const lead = { sales_nugget_attributes: { audience: ' Test   Prep' } };
    expect(getAudiencePath(lead)).toEqual('/test-prep-k12');
  });

  it('only matches word boundaries', () => {
    const lead = { sales_nugget_attributes: { audience: 'Test Preppery' } };
    expect(getAudiencePath(lead)).toEqual('');
  });
});
