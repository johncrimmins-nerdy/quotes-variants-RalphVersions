import { render, screen } from '@testing-library/react';
import Pagination from './pagination';

describe('Pagination', () => {
  it('renders Pagination links', async () => {
    const { container } = await render(
      <Pagination totalPages={10} url="/foo?bar=foobar&foo=foobaring" />
    );
    expect(container).toMatchSnapshot();
  });

  it('merges page attribute to URL query params in links', async () => {
    await render(<Pagination totalPages={10} url="/foo?bar=foobar&foo=foobaring" />);

    expect(screen.getByRole('link', { name: '1' })).toHaveAttribute(
      'href',
      '/foo?bar=foobar&foo=foobaring&page=1'
    );
  });

  describe('supress page links far from current page', () => {
    it('when on page 1', async () => {
      await render(<Pagination totalPages={10} url="/foo?bar=foobar&foo=foobaring" />);

      const present = [{ name: '1' }, { name: '2' }, { name: '3' }, { name: '10' }];
      const notPresent = [{ name: '4' }, { name: '9' }];

      present.forEach((item) => {
        expect(screen.queryByRole('link', item)).toBeInTheDocument();
      });

      notPresent.forEach((item) => {
        expect(screen.queryByRole('link', item)).not.toBeInTheDocument();
      });
    });

    it('when on page 4', async () => {
      await render(
        <Pagination currentPage={4} totalPages={10} url="/foo?bar=foobar&foo=foobaring" />
      );

      const present = [{ name: '1' }, { name: '2' }, { name: '5' }, { name: '10' }];
      const notPresent = [{ name: '6' }, { name: '9' }];

      present.forEach((item) => {
        expect(screen.queryByRole('link', item)).toBeInTheDocument();
      });

      notPresent.forEach((item) => {
        expect(screen.queryByRole('link', item)).not.toBeInTheDocument();
      });
    });

    it('when on page 5', async () => {
      await render(
        <Pagination currentPage={5} totalPages={10} url="/foo?bar=foobar&foo=foobaring" />
      );

      const present = [{ name: '1' }, { name: '4' }, { name: '6' }, { name: '10' }];
      const notPresent = [{ name: '2' }, { name: '3' }, { name: '7' }, { name: '9' }];

      present.forEach((item) => {
        expect(screen.queryByRole('link', item)).toBeInTheDocument();
      });

      notPresent.forEach((item) => {
        expect(screen.queryByRole('link', item)).not.toBeInTheDocument();
      });
    });

    it('when on page 7', async () => {
      await render(
        <Pagination currentPage={7} totalPages={10} url="/foo?bar=foobar&foo=foobaring" />
      );

      const present = [{ name: '1' }, { name: '6' }, { name: '9' }, { name: '10' }];
      const notPresent = [{ name: '2' }, { name: '5' }];

      present.forEach((item) => {
        expect(screen.queryByRole('link', item)).toBeInTheDocument();
      });

      notPresent.forEach((item) => {
        expect(screen.queryByRole('link', item)).not.toBeInTheDocument();
      });
    });

    it('when on page 10', async () => {
      await render(
        <Pagination currentPage={10} totalPages={10} url="/foo?bar=foobar&foo=foobaring" />
      );

      const present = [{ name: '1' }, { name: '8' }, { name: '9' }, { name: '10' }];
      const notPresent = [{ name: '2' }, { name: '7' }];

      present.forEach((item) => {
        expect(screen.queryByRole('link', item)).toBeInTheDocument();
      });

      notPresent.forEach((item) => {
        expect(screen.queryByRole('link', item)).not.toBeInTheDocument();
      });
    });
  });
});
