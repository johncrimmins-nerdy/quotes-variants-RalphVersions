import { RedirectParams, RedirectService } from './freemium-redirect-service';

interface TestCase {
  expected: string;
  name: string;
  params: RedirectParams;
}

const testCases: TestCase[] = [
  {
    name: 'should return default landing page if app name is not my-learning',
    params: {
      modality: '',
      redirect_to: '',
      subject: '',
      upgrade: false,
    },
    expected: `/my-learning/profile/select?return_to=${encodeURIComponent('/my-learning')}`,
  },
  {
    name: 'should return upgrade page URL if upgrade is true',
    params: {
      modality: '',
      redirect_to: '',
      subject: 'math',
      upgrade: true,
    },
    expected: `/memberships/upgrade/now`,
  },
  {
    name: 'should return default landing page if no parameters are provided',
    params: {
      modality: '',
      redirect_to: '',
      subject: '',
      upgrade: false,
    },
    expected: `/my-learning/profile/select?return_to=${encodeURIComponent('/my-learning')}`,
  },
  {
    name: 'should return subject page URL if subject is provided',
    params: {
      modality: '',
      redirect_to: '',
      subject: 'math',
      upgrade: false,
    },
    expected: `/my-learning/profile/select?return_to=${encodeURIComponent(
      '/my-learning/subjects/math?accessType=1&action=1'
    )}`,
  },
  {
    name: 'should return ai-chat with subject page if modality is provided',
    params: {
      redirect_to: '',
      modality: 'ai-chat',
      subject: 'act',
      upgrade: false,
    },
    expected: `/my-learning/profile/select?return_to=${encodeURIComponent(
      '/my-learning/subjects/act#ai-chat'
    )}`,
  },
  {
    name: 'should return ai-chat with default landing page if modality is provided and no subject',
    params: {
      redirect_to: '',
      modality: 'ai-chat',
      subject: '',
      upgrade: false,
    },
    expected: `/my-learning/profile/select?return_to=${encodeURIComponent('/my-learning#ai-chat')}`,
  },
  {
    name: 'return default landing page if modality is not ai-chat',
    params: {
      redirect_to: '',
      modality: 'online',
      subject: 'sat',
      upgrade: false,
    },
    expected: `/my-learning/profile/select?return_to=${encodeURIComponent('/my-learning')}`,
  },
  {
    name: 'should return redirect_to url if its present',
    params: {
      redirect_to: '/membership/enroll/55a3cc8d-c456-47ae-bfdd-8187341093e8',
      modality: 'online',
      subject: 'math',
      upgrade: true,
    },
    expected: `/membership/enroll/55a3cc8d-c456-47ae-bfdd-8187341093e8`,
  },
];

describe('RedirectService', () => {
  testCases.forEach(({ name, params, expected }) => {
    it(name, () => {
      const redirectService = new RedirectService(params);
      expect(redirectService.getRedirect()).toBe(expected);
    });
  });
});
