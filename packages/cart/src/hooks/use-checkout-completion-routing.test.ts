import { act, renderHook, waitFor } from '@testing-library/react';
import { useRouter, useSearchParams } from 'next/navigation';

import { UserSubscription } from '@nrdy-marketing-engine/cart/@types/user-subscription';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import useUserSubscriptionData from '@nrdy-marketing-engine/server/src/user/hooks/use-user-subscription-data';
import { track } from '@nrdy-marketing-engine/tracking';
import mockedWindowLocation from '@test/mocks/setups/mocked-window-location';
import trackCartInteraction from '../api/track/track-cart-interaction';
import useCheckoutCompletionRouting from './use-checkout-completion-routing';

/* eslint-disable max-lines */
jest.mock('../api/track/track-cart-interaction');
jest.mock('@nrdy-marketing-engine/server/src/user/context');
jest.mock('@nrdy-marketing-engine/server/src/user/hooks/use-user-subscription-data');
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
}));
jest.mock('@nrdy-marketing-engine/tracking', () => ({
  track: jest.fn(),
}));

const mockUseUserSubscriptionData = useUserSubscriptionData as jest.MockedFunction<
  typeof useUserSubscriptionData
>;
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;
const mockTrackCartInteraction = trackCartInteraction as jest.MockedFunction<
  typeof trackCartInteraction
>;
const mockUseRouter = useRouter as jest.MockedFunction<typeof useRouter>;
const mockUseSearchParams = useSearchParams as jest.Mock;
const mockTrack = track as jest.MockedFunction<typeof track>;

describe('useCheckoutCompletionRouting', () => {
  const mockRouter = { replace: jest.fn() } as any;
  mockedWindowLocation();

  beforeEach(() => {
    mockUseUserSubscriptionData.mockReturnValue({
      userSubscriptions: [],
      refetch: jest.fn(),
      fetchError: null,
      loading: false,
    });

    mockUseUserContext.mockReturnValue({
      user: {
        entity: { client_uuid: 'client_uuid' },
        students: [{ user_id: 'userid' }],
      },
      students: [{ has_active_assignment: false, has_active_placement: false }],
      studentsError: null,
    } as any);
    mockUseRouter.mockReturnValue(mockRouter);
  });

  it('returns an object with the expected properties', async () => {
    const { result } = renderHook(() => useCheckoutCompletionRouting());
    const expectedProperties = ['enableRoutingEffects'];
    expect(Object.keys(result.current)).toEqual(expectedProperties);

    await waitFor(() => {
      expect(mockRouter.replace).not.toHaveBeenCalled();
    });
  });

  describe('enableRoutingEffects', () => {
    describe('no errors encountered during fetching', () => {
      const useUserContextReturnObject: any = {
        students: [{ has_active_assignment: true, has_active_placement: true }] as any,
        user: {
          entity: { client_uuid: 'client_uuid' },
          students: [{ user_id: 'userid' }],
        },
      };

      describe('subscriptions does not have tutoring hours', () => {
        it('relocates the user to /my-learning/profile/select', () => {
          const { result } = renderHook(() => useCheckoutCompletionRouting());

          act(() => {
            result.current.enableRoutingEffects();
          });

          expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/profile/select');
          expect(trackCartInteraction).toHaveBeenCalledWith(
            'checkout_routing_success',
            'subscription does not have tutoring hours or student has a tutor',
            'checkout-completion-routing',
            {
              client_uuid: 'client_uuid',
              metadata: {
                route: '/my-learning/profile/select',
                studentHasTutor: false,
                subscriptionsHaveTutoringHours: false,
                userIdForStudent: 'userid',
              },
            }
          );
        });
      });

      describe('subscriptions do not have tutoring hours, but student has a tutor', () => {
        beforeEach(() => {
          mockUseUserContext.mockReturnValue(useUserContextReturnObject);
        });

        it('relocates the user to /my-learning/profile/select', () => {
          const { result } = renderHook(() => useCheckoutCompletionRouting());
          act(() => {
            result.current.enableRoutingEffects();
          });

          expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/profile/select');
          expect(trackCartInteraction).toHaveBeenCalledWith(
            'checkout_routing_success',
            'subscription does not have tutoring hours or student has a tutor',
            'checkout-completion-routing',
            {
              client_uuid: 'client_uuid',
              metadata: {
                route: '/my-learning/profile/select',
                studentHasTutor: true,
                subscriptionsHaveTutoringHours: false,
                userIdForStudent: 'userid',
              },
            }
          );
        });
      });

      describe('onboarding wizard is enabled', () => {
        const trackCartInteractionObject = {
          client_uuid: 'client_uuid',
          metadata: {
            route: '/my-learning/welcome',
            studentHasTutor: true,
            subscriptionsHaveTutoringHours: false,
            userIdForStudent: 'userid',
          },
        };

        beforeEach(() => {
          mockUseUserContext.mockReturnValue(useUserContextReturnObject);
          mockUseSearchParams.mockReturnValue(new URLSearchParams('?q=quote-id-abc123'));
        });

        it.each(['variant', 'variant-no-assessment', 'variant-v2'])(
          'relocates the user to /my-learning/welcome when flag is %s',
          (flag) => {
            const mockLDClient = {
              variation: jest.fn().mockReturnValue(flag),
            };
            const { result } = renderHook(() =>
              useCheckoutCompletionRouting({
                ldClient: mockLDClient as any,
              })
            );

            act(() => {
              result.current.enableRoutingEffects();
            });

            expect(mockLDClient.variation).toHaveBeenCalledWith(
              'ACT-417-onboarding-wizard',
              '' // empty string is the OFF value for the flag
            );
            expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/welcome');
            expect(trackCartInteraction).toHaveBeenCalledWith(
              'checkout_routing_success',
              'student has a quote and onboarding is enabled',
              'checkout-completion-routing',
              trackCartInteractionObject
            );
          }
        );
      });

      describe('subscriptions has tutoring hours, and student does not have a tutor', () => {
        beforeEach(() => {
          mockUseUserSubscriptionData.mockReturnValue({
            userSubscriptions: [
              {
                entitlements: [
                  {
                    configuration: {
                      number_of_hours: 10,
                    },
                    type: 'tutoring_hours',
                  },
                ],
              },
            ] as UserSubscription[],
            refetch: jest.fn(),
            fetchError: null,
            loading: false,
          });
        });

        it('sets the window location to /my-learning/tutors/new (CRP flow)', async () => {
          const { result } = renderHook(() => useCheckoutCompletionRouting());

          act(() => {
            result.current.enableRoutingEffects();
          });

          expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/tutors/new');
          await waitFor(() => {
            expect(trackCartInteraction).toHaveBeenCalledWith(
              'checkout_routing_success',
              'subscription has tutoring hours and student has no tutor',
              'checkout-completion-routing',
              {
                client_uuid: 'client_uuid',
                metadata: {
                  route: '/my-learning/tutors/new',
                  studentHasTutor: false,
                  subscriptionsHaveTutoringHours: true,
                  userIdForStudent: 'userid',
                },
              }
            );
          });
        });

        describe('user has an enrollmentItemId', () => {
          beforeEach(() => {
            mockUseSearchParams.mockReturnValue(new URLSearchParams('?enrollmentItemId=123'));
          });

          it('sets the window location to /membership/enroll/*', async () => {
            const { result } = renderHook(() => useCheckoutCompletionRouting());
            act(() => result.current.enableRoutingEffects());

            expect(mockRouter.replace).toHaveBeenCalledWith('/membership/enroll/123?thankyou=1');
            await waitFor(() => {
              expect(trackCartInteraction).toHaveBeenCalledWith(
                'checkout_routing_success',
                'user is enrolling in a course',
                'checkout-completion-routing',
                expect.objectContaining({
                  metadata: expect.objectContaining({
                    route: '/membership/enroll/123?thankyou=1',
                  }),
                })
              );
            });
          });
        });
      });
    });

    describe('errors accountered during fetching', () => {
      describe('errors during studentData fetch', () => {
        beforeEach(() => {
          mockUseUserContext.mockReturnValue({
            students: null,
            user: {
              entity: { client_uuid: 'client_uuid' },
              students: [{ user_id: 'userid' }],
            },
            loading: false,
            studentsError: new Error('some error'),
          } as any);
        });

        it('relocates the user to /my-learning/tutors/new', () => {
          const { result } = renderHook(() => useCheckoutCompletionRouting());

          act(() => {
            result.current.enableRoutingEffects();
          });

          expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/tutors/new');
        });
      });

      describe('errors during userSubscriptions fetch', () => {
        beforeEach(() => {
          mockUseUserSubscriptionData.mockReturnValue({
            userSubscriptions: [],
            refetch: jest.fn(),
            fetchError: new Error('error'),
            loading: false,
          });
        });

        it('relocates the user to /my-learning/tutors/new', () => {
          const { result } = renderHook(() => useCheckoutCompletionRouting());

          act(() => {
            result.current.enableRoutingEffects();
          });

          expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/tutors/new');
        });
      });

      describe('student user id is not found', () => {
        beforeEach(() => {
          mockUseUserContext.mockReturnValue({
            user: {
              entity: { client_uuid: 'client_uuid' },
              students: [{}],
            },
          } as any);

          mockUseUserContext.mockReturnValue({
            students: [],
            user: {
              entity: { client_uuid: 'client_uuid' },
              students: [],
            },
          } as any);
        });

        it('relocates the user to default catch all route /my-learning/profile/select', async () => {
          const { result } = renderHook(() => useCheckoutCompletionRouting());

          act(() => {
            result.current.enableRoutingEffects();
          });

          expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/profile/select');

          await waitFor(() => {
            expect(mockTrackCartInteraction).toHaveBeenCalledWith(
              'checkout_routing_catch_all',
              'userIdForStudent is undefined and fetches are done loading routing to /my-learning/profile/select',
              'checkout-completion-routing',
              {
                client_uuid: 'client_uuid',
                metadata: {
                  route: '/my-learning/profile/select',
                  userIdForStudent: undefined,
                },
              }
            );
          });
        });
      });
    });
  });

  describe('fetch student data', () => {
    beforeEach(() => {
      mockUseUserSubscriptionData.mockReturnValue({
        userSubscriptions: null,
        refetch: jest.fn(() => Promise.resolve()),
        fetchError: null,
        loading: false,
      });
    });

    describe('successful fetch', () => {
      const mockFetchStudentData = jest.fn();

      beforeEach(() => {
        mockUseUserContext.mockReturnValue({
          students: null,
          user: {
            entity: { client_uuid: 'client_uuid' },
            students: [],
          },
        } as any);
      });

      it('calls student fetch if !userSubscriptions && fetchTrigger && userIdForStudent && !userSubscriptionsFetchError', async () => {
        const { result } = renderHook(() => useCheckoutCompletionRouting());

        act(() => {
          result.current.enableRoutingEffects();
        });

        await waitFor(() => {
          expect(mockTrackCartInteraction).toHaveBeenCalledWith(
            'checkout_routing_student_data_fetch_success',
            'success',
            'checkout-completion-routing',
            {
              client_uuid: 'client_uuid',
            }
          );
        });
      });
    });

    describe('unsuccessful fetch', () => {
      const mockFetchStudentData = jest.fn(() => Promise.reject('error'));

      beforeEach(() => {
        mockUseUserContext.mockReturnValue({
          students: null,
          user: {
            entity: { client_uuid: 'client_uuid' },
            students: [],
          },
          studentsError: new Error('error'),
        } as any);
      });

      it('calls student fetch if !userSubscriptions && fetchTrigger && userIdForStudent && !userSubscriptionsFetchError', async () => {
        const { result } = renderHook(() => useCheckoutCompletionRouting());

        act(() => {
          result.current.enableRoutingEffects();
        });

        await waitFor(() => {
          expect(mockTrackCartInteraction).toHaveBeenCalledWith(
            'checkout_routing_student_data_fetch_failure',
            'error',
            'checkout-completion-routing',
            {
              client_uuid: 'client_uuid',
              metadata: {
                error: new Error('error'),
              },
            }
          );
        });
      });
    });
  });

  describe('fetch user subscriptions', () => {
    beforeEach(() => {
      mockUseUserContext.mockReturnValue({
        students: [],
        user: {
          entity: { client_uuid: 'client_uuid' },
          students: [],
        },
      } as any);
      mockUseUserContext.mockReturnValue({
        user: {
          entity: { client_uuid: 'client_uuid' },
          students: [{ user_id: 'userid' }],
        },
      } as any);
    });

    describe('successful fetch', () => {
      const mockFetchUserSubscriptions = jest.fn(() => Promise.resolve());

      beforeEach(() => {
        mockUseUserSubscriptionData.mockReturnValue({
          userSubscriptions: null,
          refetch: mockFetchUserSubscriptions,
          fetchError: null,
          loading: false,
        });
      });

      it('calls user subscriptions fetch if !userSubscriptions && fetchTrigger && userIdForStudent && !userSubscriptionsFetchError', async () => {
        const { result } = renderHook(() => useCheckoutCompletionRouting());

        act(() => {
          result.current.enableRoutingEffects();
        });

        expect(mockFetchUserSubscriptions).toHaveBeenCalled();

        await waitFor(() => {
          expect(mockTrackCartInteraction).toHaveBeenCalledWith(
            'checkout_routing_user_subscriptions_fetch_success',
            'success',
            'checkout-completion-routing',
            {
              client_uuid: 'client_uuid',
            }
          );
        });
      });
    });

    describe('unsuccessful fetch', () => {
      const mockFetchUserSubscriptions = jest.fn(() => Promise.reject('error'));

      beforeEach(() => {
        mockUseUserSubscriptionData.mockReturnValue({
          userSubscriptions: null,
          refetch: mockFetchUserSubscriptions,
          fetchError: null,
          loading: false,
        });
      });

      it('calls user subscriptions fetch if !userSubscriptions && fetchTrigger && userIdForStudent && !userSubscriptionsFetchError', async () => {
        const { result } = renderHook(() => useCheckoutCompletionRouting());

        act(() => {
          result.current.enableRoutingEffects();
        });

        expect(mockFetchUserSubscriptions).toHaveBeenCalled();

        await waitFor(() => {
          expect(mockTrackCartInteraction).toHaveBeenCalledWith(
            'checkout_routing_user_subscriptions_fetch_failure',
            'error',
            'checkout-completion-routing',
            {
              client_uuid: 'client_uuid',
              metadata: {
                error: 'error',
              },
            }
          );
        });
      });
    });
  });
});
