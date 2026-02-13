import {
  GetServerSidePropsContext,
  GetServerSidePropsResult,
  GetStaticPropsContext,
  GetStaticPropsResult,
} from 'next';
import { ParsedUrlQuery } from 'querystring';

/**
 * Sets up a decorator for a getServerSideProps function, which can be used to
 * add props to a page without having to modify the page itself.
 *
 *     function decorator<T extends PropsDecoratorResult>(prevResult: T) {
 *       return addDecoratorProps(prevResult, { newProp: 'newProp' });
 *     }
 *
 *     export function getServerSideProps() {
 *       return decorator({ props: {} });
 *       // or chaining: return Promise.resolve({ props: {} }).then(decorator);
 *     }
 *
 *     function decoratorWithContext<T extends PropsDecoratorResult>(prevResult: T, context: GetServerSidePropsContext) {
 *       return addDecoratorProps(prevResult, {
 *         // context could be SSG so 'req' needs to be checked
 *         token: 'req' in context ? context.req.cookies.vt_authentication_token : null,
 *       });
 *     }
 *
 *     export function getServerSideProps(context) {
 *       return Promise.resolve({ props: {} }).then(res => decorator(res, context));
 *     }
 *
 */
export type PropsDecoraterResult =
  | GetServerSidePropsResult<Record<string, any>>
  | GetStaticPropsResult<Record<string, any>>;

export type PropsDecoratorContext =
  | GetServerSidePropsContext<ParsedUrlQuery>
  | GetStaticPropsContext<ParsedUrlQuery>;
