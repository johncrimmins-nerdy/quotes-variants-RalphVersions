import Interpolation from './interpolation';

describe('Interpolation', () => {
  const vars = {
    company: 'Varsity Tutors',
    user: {
      name: 'Dave',
      age: 18,
    },
  };

  const interpolation = new Interpolation(vars);

  describe('%percent% mode', () => {
    it('interpolates vars into text', () => {
      const output = interpolation.parse('Welcome to %company%.');
      expect(output).toEqual('Welcome to Varsity Tutors.');
    });

    it('supports dotted notation', () => {
      const output = interpolation.parse(
        'Hello, %user.name%. Your name is %user.name.length% letters.'
      );
      expect(output).toEqual('Hello, Dave. Your name is 4 letters.');
    });

    it('supports pipes to pick first truthy value', () => {
      const output = interpolation.parse(
        'Hello, %name|user.name|"Joe"% %user.last_name|"Bloggs"%.'
      );
      expect(output).toEqual('Hello, Dave Bloggs.');
    });

    it('continues to next in the event of missing props', () => {
      const output = interpolation.parse('Hello, %user.name.missing.props|"person"%.');
      expect(output).toEqual('Hello, person.');
    });

    it('renders not found prop as an empty string', () => {
      const output = interpolation.parse('%notfound%');
      expect(output).toEqual('');
    });
  });

  describe('${javascript} mode', () => {
    it('interpolates code into text', () => {
      const output = interpolation.parse('Welcome to ${company}.');
      expect(output).toEqual('Welcome to Varsity Tutors.');
    });

    it('returns blank for undefined vars or JS errors', () => {
      const output = interpolation.parse('${greeting || "Hello"} and welcome.');
      expect(output).toEqual(' and welcome.');
    });

    it('can safely reference undefined vars using `vars`', () => {
      const output = interpolation.parse('Welcome to ${vars.locale || vars.company}.');
      expect(output).toEqual('Welcome to Varsity Tutors.');
    });

    it('supports function calls', () => {
      const output = interpolation.parse('Welcome to ${company.toLocaleUpperCase()}.');
      expect(output).toEqual('Welcome to VARSITY TUTORS.');
    });

    it('supports complex interpolation', () => {
      const output = interpolation.parse(
        'Welcome to ${`a company called ${company}, ${user.name.toUpperCase()}`}.'
      );
      expect(output).toEqual('Welcome to a company called Varsity Tutors, DAVE.');
    });

    it('renders null as an empty string', () => {
      const output = interpolation.parse('${null}');
      expect(output).toEqual('');
    });

    it('renders undefined as an empty string', () => {
      const output = interpolation.parse('${undefined}');
      expect(output).toEqual('');
    });

    it('renders false as "false"', () => {
      const output = interpolation.parse('${false}');
      expect(output).toEqual('false');
    });

    it('renders 0 as "0"', () => {
      const output = interpolation.parse('${0}');
      expect(output).toEqual('0');
    });
  });

  it('converts all empty values (except zero or false) to a blank string', () => {
    const output = interpolation.parse(
      'Empty values can be ${null}, ${undefined}, ${""}, ${false}, ${0}, ${unknown.unknown}'
    );
    expect(output).toEqual('Empty values can be , , , false, 0, ');
  });
});
