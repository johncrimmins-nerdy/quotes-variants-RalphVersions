/* eslint-disable max-lines */
import fs from 'fs';
import fetch from 'jest-fetch-mock';
import path from 'path';
import aggregationResponse from '../fixtures/item-search/aggregation_response.json';
import clientFacets from '../fixtures/item-search/client_facets.json';
import clientMappedAggregations from '../fixtures/item-search/client_mapped_aggregations.json';
import mappedAggResponse from '../fixtures/item-search/mapped_facet_response.json';
import searchResult from '../fixtures/item-search/result.json';
import dig from './dig';
import ItemSearch from './item-search';

const queryTemplate = fs.readFileSync(
  path.resolve(__dirname, '../fixtures/item-search/query.txt'),
  'utf8'
);
const blankTemplate = fs.readFileSync(
  path.resolve(__dirname, '../fixtures/item-search/blank_query.txt'),
  'utf8'
);
const phraseTemplate = fs.readFileSync(
  path.resolve(__dirname, '../fixtures/item-search/phrase_query.txt'),
  'utf8'
);

describe('Item Search', () => {
  const filters = { all: [{ subjects: ['math'] }] };
  const expectedFilters = [
    { bool: { must: [{ terms: { 'subjects.enum': ['math'] } }, { term: { e_commerce: true } }] } },
  ];

  async function search(engine, query, page, filters, min_score = 0) {
    const client = await ItemSearch(engine);
    fetch.mockResponse((req) => {
      if (req.url.indexOf('/query.txt') > -1) {
        return Promise.resolve(queryTemplate);
      } else if (req.url.indexOf('/blank_query.txt') > -1) {
        return Promise.resolve(blankTemplate);
      } else if (req.url.indexOf('/phrase_query.txt') > -1) {
        return Promise.resolve(phraseTemplate);
      } else if (req.url.indexOf('_search') > -1 && req.method === 'POST') {
        return Promise.resolve(JSON.stringify(searchResult));
      } else {
        return Promise.reject(`No matching mock for ${req.method} of ${req.url}`);
      }
    });
    return await client.search(query, { page, filters, min_score });
  }

  it('calls production servers', async () => {
    await search('items-pr', '', {}, []);
    expect(fetch.mock.calls[0][0]).toMatch(/varsitytutors.com/);
    expect(fetch.mock.calls[1][0]).toMatch(/varsitytutors.com/);
  });

  it('calls staging servers', async () => {
    await search('items-st', '', {}, []);
    expect(fetch.mock.calls[0][0]).toMatch(/vtstaging/);
    expect(fetch.mock.calls[1][0]).toMatch(/vtstaging/);
  });

  it('calls catalog-items', async () => {
    await search('items-pr', '', {}, []);
    expect(fetch.mock.calls[1][0]).toMatch(/.com\/catalog-items\//);
  });

  it('replaces placeholders for blank query', async () => {
    //quick check of the template file
    await search('items-st', '', { current: 0, size: 24 }, filters);
    const body = dig(['calls', 1, '1', 'body'], fetch.mock);

    expect(body.match(/INSERT_QUERY_STRING/gi)).toBeNull();
    //this parse will fail if the body is not valid JSON
    const payload = JSON.parse(body);
    expect(payload.from).toBe(0);
    expect(payload.size).toBe(24);
    expect(payload.query.function_score.query.bool.filter).toEqual(expectedFilters);
  });

  it('replaces placeholders for simple query', async () => {
    await search('items-st', 'algebra', { current: 0, size: 24 }, filters);
    const body = dig(['calls', 1, '1', 'body'], fetch.mock);

    expect(body.match(/INSERT_QUERY_STRING/gi)).toBeNull();
    expect(body.match(/algebra/gi)).toHaveLength(5);
    //this parse will fail if the body is not valid JSON
    const payload = JSON.parse(body);
    expect(payload.from).toBe(0);
    expect(payload.size).toBe(24);
    expect(payload.query.function_score.query.bool.filter).toEqual(expectedFilters);
  });

  it('replaces placeholders for phrase query', async () => {
    await search('items-st', 'intermediate algebra', { current: 0, size: 24 }, filters);
    const body = dig(['calls', 1, '1', 'body'], fetch.mock);

    expect(body.match(/INSERT_QUERY_STRING/gi)).toBeNull();
    expect(body.match(/intermediate algebra/gi)).toHaveLength(5);
    //this parse will fail if the body is not valid JSON
    const payload = JSON.parse(body);
    expect(payload.from).toBe(0);
    expect(payload.size).toBe(24);
    expect(payload.query.function_score.query.bool.filter).toEqual(expectedFilters);
  });

  it('replaces quotation marks for phrase query', async () => {
    await search('items-st', '"special education math"', { current: 0, size: 24 }, filters);
    const body = dig(['calls', 1, '1', 'body'], fetch.mock);

    expect(body.match(/INSERT_QUERY_STRING/gi)).toBeNull();
    expect(body.match(/'special education math'/gi)).toHaveLength(5);
    //this parse will fail if the body is not valid JSON
    const payload = JSON.parse(body);
    expect(payload.from).toBe(0);
    expect(payload.size).toBe(24);
    expect(payload.query.function_score.query.bool.filter).toEqual(expectedFilters);
  });

  it('parses results for caller', async () => {
    const result = await search('items-st', 'algebra', { size: 10 }, []);

    expect(Object.keys(result)).toEqual(['rawInfo', 'rawResults']);
    const expected = {
      meta: { page: { current: 1, size: 10, total_pages: 3, total_results: 23 } },
    };
    expect(result.rawInfo).toEqual(expected);
    expect(result.rawResults).toHaveLength(5);
    const resultKeys = [
      'business_units',
      'description',
      'description_formatted',
      'details_page',
      'grade_full_range',
      'id',
      'images',
      'instructor_names',
      'parent_group',
      'price_cents',
      'session_count',
      'session_length_minutes',
      'session_per_week',
      'start_dates',
      'start_times',
      'subjects',
      'title',
      'title_formatted',
      'week_count',
    ];
    expect(Object.keys(result.rawResults[0])).toEqual(expect.arrayContaining(resultKeys));
  });

  it('injects min_score if passed', async () => {
    await search('items-st', 'chemistry', { size: 5 }, [], 10);
    const body = dig(['calls', 1, '1', 'body'], fetch.mock);
    const payload = JSON.parse(body);
    expect(payload.min_score).toBe(10);
  });

  it('defaults min_score to 0 if not passed', async () => {
    await search('items-st', 'chemistry', { size: 5 }, []);
    const payload = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(payload.min_score).toBe(0);
  });
});

describe('facets', () => {
  async function facets(engine, query, filters, facets) {
    const client = await ItemSearch(engine);
    fetch.resetMocks();
    fetch.mockResponse((req) => {
      if (req.url.indexOf('/query.txt') > -1) {
        return Promise.resolve(queryTemplate);
      } else if (req.url.indexOf('/blank_query.txt') > -1) {
        return Promise.resolve(blankTemplate);
      } else if (req.url.indexOf('/phrase_query.txt') > -1) {
        return Promise.resolve(phraseTemplate);
      } else if (req.url.indexOf('_search') > -1 && req.method === 'POST') {
        return Promise.resolve(JSON.stringify(aggregationResponse));
      } else {
        return Promise.reject(`No matching mock for ${req.method} of ${req.url}`);
      }
    });
    return await client.facets(query, { filters, facets });
  }
  it('calls production servers', async () => {
    await facets('items-pr', '', [], clientFacets);
    expect(fetch.mock.calls[0][0]).toMatch(/varsitytutors.com/);
    expect(fetch.mock.calls[1][0]).toMatch(/varsitytutors.com/);
  });

  it('calls staging servers', async () => {
    await facets('items-st', '', [], clientFacets);
    expect(fetch.mock.calls[0][0]).toMatch(/vtstaging/);
    expect(fetch.mock.calls[1][0]).toMatch(/vtstaging/);
  });

  it('converts filters', async () => {
    const input = {
      all: [
        { business_units: ['VSD', 'Camps', 'Courses'] },
        { grades: ['9th Grade', '10th Grade', '11th Grade', '12th Grade'] },
        { subjects: 'algebra' },
        {
          any: [{ price_cents: { gte: 0.01 } }],
        },
      ],
    };
    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            { terms: { grades: ['9th Grade', '10th Grade', '11th Grade', '12th Grade'] } },
            { term: { 'subjects.enum': 'algebra' } },
            {
              bool: {
                should: [{ range: { price_cents: { gte: 0.01 } } }],
                minimum_should_match: 1,
              },
            },
            { term: { e_commerce: true } },
          ],
        },
      },
    ];
    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(fetch.mock.calls[1][1].body.toString());
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  //The input payload is an example of how parent and child filters are
  //passed in as siblings in the any match block
  it('converts nested filters', async () => {
    const input = {
      all: [
        { business_units: ['VSD', 'Camps', 'Courses'] },
        { grades: ['6th Grade', '7th Grade', '8th Grade'] },
        { subjects: 'Test Prep' },
        { days_of_week: ['Wednesday'] },
        { start_dates: { gte: '2020-12-16T08:00:00.000Z' } },
        { end_date: { lte: '2021-01-11T08:00:00.000Z' } },
        {
          any: [
            { price_cents: { gte: 0.01 } },
            {
              start_times: {
                gte: '1970-01-01T12:00:00.000Z',
                lte: '1970-01-01T19:59:59.000Z',
              },
            },
            {
              end_times: {
                gte: '1970-01-01T17:00:00.000Z',
                lte: '1970-01-01T23:59:59.000Z',
              },
            },
          ],
        },
      ],
    };

    //This is the expected output with the fields from the any block above
    //split into the parent and child (nested) portions of the query payload
    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            { terms: { grades: ['6th Grade', '7th Grade', '8th Grade'] } },
            { term: { 'subjects.enum': 'Test Prep' } },
            {
              bool: {
                should: [{ range: { price_cents: { gte: 0.01 } } }],
                minimum_should_match: 1,
              },
            },
            { term: { e_commerce: true } },
            {
              nested: {
                path: 'child_items',
                inner_hits: { size: 100 },
                query: {
                  bool: {
                    must: [
                      { terms: { 'child_items.days_of_week': ['Wednesday'] } },
                      { range: { 'child_items.start_date': { gte: '2020-12-16T08:00:00.000Z' } } },
                      { range: { 'child_items.end_date': { lte: '2021-01-11T08:00:00.000Z' } } },
                      {
                        bool: {
                          minimum_should_match: 1,
                          should: [
                            {
                              range: {
                                'child_items.start_times': {
                                  gte: '1970-01-01T12:00:00.000Z',
                                  lte: '1970-01-01T19:59:59.000Z',
                                },
                              },
                            },
                            {
                              range: {
                                'child_items.end_times': {
                                  gte: '1970-01-01T17:00:00.000Z',
                                  lte: '1970-01-01T23:59:59.000Z',
                                },
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('handles exclusion filters', async () => {
    const input = {
      all: [
        { business_units: ['VSD', 'Camps', 'Courses'] },
        { days_of_week: 'Wednesday' },
        {
          any: [
            {
              start_times: {
                gte: '1970-01-01T12:00:00.000Z',
                lte: '1970-01-01T19:59:59.000Z',
              },
            },
          ],
        },
      ],
      none: [
        { business_units: ['Celebrity'] },
        { days_of_week: ['Sunday', 'Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday'] },
        { exists: { field: 'topic_ids' } },
      ],
    };

    //This is the expected output with the fields from the any block above
    //split into the parent and child (nested) portions of the query payload
    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            { term: { e_commerce: true } },
            {
              nested: {
                path: 'child_items',
                inner_hits: { size: 100 },
                query: {
                  bool: {
                    must: [
                      { term: { 'child_items.days_of_week': 'Wednesday' } },
                      {
                        bool: {
                          minimum_should_match: 1,
                          should: [
                            {
                              range: {
                                'child_items.start_times': {
                                  gte: '1970-01-01T12:00:00.000Z',
                                  lte: '1970-01-01T19:59:59.000Z',
                                },
                              },
                            },
                          ],
                        },
                      },
                    ],
                    must_not: [
                      {
                        terms: {
                          'child_items.days_of_week': [
                            'Sunday',
                            'Monday',
                            'Tuesday',
                            'Thursday',
                            'Friday',
                            'Saturday',
                          ],
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
          must_not: [
            { terms: { business_units: ['Celebrity'] } },
            { exists: { field: 'topic_ids' } },
          ],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('handles empty input', async () => {
    const input = '';
    const expected = [
      {
        bool: {
          must: [{ term: { e_commerce: true } }],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('sets fallback [] if expected keys missing', async () => {
    const input = { key1: 'value1' };
    const expected = [
      {
        bool: {
          must: [{ term: { e_commerce: true } }],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('handles datetime range validation - both dates incorrect', async () => {
    const input = {
      all: [
        { business_units: ['VSD', 'Camps', 'Courses'] },
        {
          start_times: {
            from: '1970-01-02T01:00:00.000Z',
            to: '1970-01-03T05:59:59.000Z',
          },
        },
      ],
    };

    //This is the expected output with datetime validation
    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            { term: { e_commerce: true } },
            {
              nested: {
                path: 'child_items',
                inner_hits: { size: 100 },
                query: {
                  bool: {
                    must: [
                      {
                        range: {
                          'child_items.start_times': {
                            gte: '1970-01-01T01:00:00.000Z',
                            lte: '1970-01-01T05:59:59.000Z',
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('handles datetime range validation - start date incorrect', async () => {
    const input = {
      all: [
        { business_units: ['VSD', 'Camps', 'Courses'] },
        {
          start_times: {
            from: '1969-12-31T19:00:00.000Z',
            to: '1970-01-01T05:59:59.000Z',
          },
        },
      ],
    };

    //This is the expected output with datetime validation
    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            { term: { e_commerce: true } },
            {
              nested: {
                path: 'child_items',
                inner_hits: { size: 100 },
                query: {
                  bool: {
                    must_not: [
                      {
                        range: {
                          'child_items.start_times': {
                            gt: '1970-01-01T05:59:59.000Z',
                            lt: '1970-01-01T19:00:00.000Z',
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('handles datetime range validation - end date incorrect', async () => {
    const input = {
      all: [
        { business_units: ['VSD', 'Camps', 'Courses'] },
        {
          end_times: {
            from: '1970-01-01T20:00:00.000Z',
            to: '1970-01-02T01:59:59.000Z',
          },
        },
      ],
    };

    //This is the expected output with datetime validation
    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            { term: { e_commerce: true } },
            {
              nested: {
                path: 'child_items',
                inner_hits: { size: 100 },
                query: {
                  bool: {
                    must_not: [
                      {
                        range: {
                          'child_items.end_times': {
                            gt: '1970-01-01T01:59:59.000Z',
                            lt: '1970-01-01T20:00:00.000Z',
                          },
                        },
                      },
                    ],
                  },
                },
              },
            },
          ],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('handles all filter in non-array format', async () => {
    const input = {
      all: { business_units: ['VSD', 'Camps', 'Courses'], class_size: 'Small Group' },
    };

    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            { term: { class_size: 'Small Group' } },
            { term: { e_commerce: true } },
          ],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('handles "any" key with no child array', async () => {
    const input = {
      all: [{ business_units: ['VSD', 'Camps', 'Courses'] }, { any: { key1: 'value1' } }],
    };

    //This is the expected output with datetime validation
    const expected = [
      {
        bool: {
          must: [
            { terms: { business_units: ['VSD', 'Camps', 'Courses'] } },
            {
              bool: {
                should: [{ term: { key1: 'value1' } }],
                minimum_should_match: 1,
              },
            },
            { term: { e_commerce: true } },
          ],
        },
      },
    ];

    await facets('items-st', '', input, clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.query.function_score.query.bool.filter).toEqual(expected);
  });

  it('appends facet terms to request body', async () => {
    await facets('items-st', '', [], clientFacets);
    const body = JSON.parse(dig(['calls', 1, '1', 'body'], fetch.mock));
    expect(body.from).toBe(0);
    expect(body.size).toBe(0);
    expect(body.aggregations).toEqual(clientMappedAggregations);
  });

  it('parses results', async () => {
    const results = await facets('items-st', '', [], clientFacets);
    expect(results.info.facets).toEqual(mappedAggResponse.facets);
  });
});
