/* eslint-disable max-lines */

const placeholders = {
  vt_homepage_leadform: {
    leadForm: {
      _modelApiKey: 'lead_form',
      slug: 'vt_homepage_leadform',
      showProgressBar: true,
      progressBarStyle: 'Progress Bar with Text',
      showEducationConsultant: null,
      hiddenFields: null,
      variant: '',
      countryCode: 'US',
      image: null,
      mobileImage: null,
      steps: [
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What product(s) are you interested in today?',
          content: '',
          explainer: '*(Optional) Select all that apply.*',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'product_type',
          name: 'product_type',
          choices: {
            '1-on-1 tutoring': '1-on-1 tutoring',
            'Free & paid classes': 'Free & paid classes',
          },
          informationalContent: null,
          checkboxes: true,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'Who is this for?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'who_needs_tutor',
          name: 'who_needs_tutor',
          choices: {
            myself: 'Myself',
            child: 'My child',
            other: 'Someone else',
          },
          informationalContent: null,
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'When do you want to start?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'how_soon',
          name: 'how_soon',
          choices: {
            'right-away': 'Right away',
            'few-weeks': 'In a few weeks',
            'not-sure': 'Not sure',
          },
          informationalContent: null,
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'panel_form_input',
          headline: 'What is your name?',
          content: '',
          explainer: '',
          inputFields: [
            {
              type: 'full_name',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'full_name',
          informationalContent: null,
        },
        {
          _modelApiKey: 'panel_form_input',
          headline: 'What is your zip code?',
          content: '',
          explainer: '',
          inputFields: [
            {
              type: 'zip_code',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'zip_code',
          informationalContent: null,
        },
        {
          _modelApiKey: 'panel_form_input',
          headline: 'What is your email address?',
          content: '',
          explainer: '',
          inputFields: [
            {
              type: 'email',
              text: '',
              name: '',
              explainer: '',
              required: false,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'email',
          informationalContent: null,
        },
        {
          _modelApiKey: 'panel_form_input',
          headline: 'What is your phone number?',
          content: '',
          explainer: '',
          inputFields: [
            {
              type: 'phone_number',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'phone_number',
          informationalContent: null,
        },
        {
          _modelApiKey: 'action_submit_form',
          conditions: null,
          action: 'new_contact',
          userType: '',
        },
        {
          _modelApiKey: 'panel_content',
          headline: 'Well done!',
          content: 'You have successfully completed the form.',
          explainer: '',
          backButton: null,
          stepName: 'thank_you',
          informationalContent: null,
          continueButton: null,
        },
      ],
      informationalContent: [],
      pushState: null,
    },
  },
  vt_homepage_info_leadform: {
    leadForm: {
      _modelApiKey: 'lead_form',
      slug: 'vt_homepage_info_leadform',
      showProgressBar: true,
      progressBarStyle: 'Progress Bar with Text',
      showEducationConsultant: false,
      hiddenFields: null,
      variant: 'hero_image',
      countryCode: '',
      image: {
        alt: 'Form',
        filename: 'homepage-yellow-background-illustration.jpg',
        url: 'https://llt.imgix.net/v1/1623102986-homepage-yellow-background-illustration.jpg',
        width: 6668,
        height: 2501,
        customData: {},
        focalPoint: {
          x: 0.5,
          y: 0.5,
        },
      },
      mobileImage: {
        alt: 'Form',
        filename: 'homepage-yellow-background-illustration.jpg',
        url: 'https://llt.imgix.net/v1/1623102986-homepage-yellow-background-illustration.jpg',
        width: 6668,
        height: 2501,
        customData: {},
        focalPoint: {
          x: 0.5,
          y: 0.5,
        },
      },
      steps: [
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'Whatever your learning goals may be, we can help.',
          content: 'Tell us more about yourself:',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'tell_us_about_yourself',
          name: 'user_role',
          choices: ["I'm a Parent or Guardian", "I'm a Student"],
          informationalContent: null,
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
          ],
          stepNameTo: 'parent_grade_level',
          stepNameElse: 'student_grade_level',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What grade level is your child in?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_grade_level',
          name: 'grade_level',
          choices: ['Elementary', 'Middle School', 'High School', 'College', 'Other'],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Parent > We look at 100+ variables to create plan...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'We look at 100+ variables to create a **personalized learning plan** just for your student.',
                illustration: {
                  alt: 'Icon of a piece of paper with an ordered list',
                  filename: 'paper-ordered-list.svg',
                  url: 'https://llt.imgix.net/v1/1623190819-paper-ordered-list.svg',
                  width: 47,
                  height: 67,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'parent_needs_help_with',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What would you like to get help with today?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_needs_help_with',
          name: 'needs_help_with',
          choices: ['Academics', 'Test Prep', 'Enrichment / Development', 'Other'],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Parent > Covering 3K+ Subjects, we can connect...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Covering **3,000+ subjects**, we can connect your student with highly vetted experts, self-study tools, and more.',
                illustration: {
                  alt: 'Open book icon',
                  filename: 'book-open.svg',
                  url: 'https://llt.imgix.net/v1/1623190813-book-open.svg',
                  width: 67,
                  height: 66,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              needs_help_with: {
                eq: 'Test Prep',
              },
            },
          ],
          stepNameTo: 'parent_testprep_supportinterest',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              needs_help_with: {
                in: 'Academics, Other',
              },
            },
          ],
          stepNameTo: 'parent_academicsother_whyneedshelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
          ],
          stepNameTo: 'parent_enrichmentdev_supportinterest',
          stepNameElse: 'fallback_fullname',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What type of support are you interested in?',
          content: '(Select all that apply)',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_testprep_supportinterest',
          name: 'types_of_help',
          choices: [
            'Private 1-on-1 instruction',
            'Structured group instruction',
            'Self-guided w/ helpful tools',
            'Not sure',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: "Any Product > Test Prep > Parent > Review: VT helped expand my son's knowledge and test prep skills",
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'Varsity Tutors helped expand my son’s knowledge and test prep skills. He got a great score and was admitted to his first choice of schools... with a scholarship!',
                author: 'Mansi, Parent',
                illustration: {
                  alt: 'Feminine Cartoon Avatar',
                  filename: 'avatar-woman-two.svg',
                  url: 'https://llt.imgix.net/v1/1623179710-avatar-woman-two.svg',
                  width: 40,
                  height: 40,
                  customData: {
                    h: '64',
                    w: '64',
                  },
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: true,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'parent_howmuchhelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'Which best describes why your student needs help?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_academicsother_whyneedshelp',
          name: 'why_needs_help',
          choices: [
            "They're struggling in class",
            "They're hoping to get ahead",
            'They need a specific grade/score',
            'Other',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: "Assessments > Any Subject > Any User > Adaptive assessments help identify a student's strengths...",
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Our **adaptive assessments** help identify a student\'s strengths and weaknesses and generate a **"roadmap" to improvement**.',
                illustration: {
                  alt: 'Apple icon with a plus sign',
                  filename: 'apple-with-plus.svg',
                  url: 'https://llt.imgix.net/v1/1623190809-apple-with-plus.svg',
                  width: 67,
                  height: 64,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'parent_howmuchhelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What type of support are you interested in?',
          content: ' (Select all that apply)',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_enrichmentdev_supportinterest',
          name: 'types_of_help',
          choices: [
            'Private 1-on-1 instruction',
            'Structured group instruction',
            'Self-guided w/ helpful tools',
            'Not sure',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > Review: The online interface is awesome... Customer service is great...',
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'The online interface is awesome and has pretty much everything you need. Customer service is great and they even checked in to make sure everything was going well!',
                author: 'Marcos, Student',
                illustration: {
                  alt: 'Masculine Cartoon Avatar',
                  filename: 'avatar-man.svg',
                  url: 'https://llt.imgix.net/v1/1623259717-avatar-man.svg',
                  width: 48,
                  height: 49,
                  customData: {
                    h: '64',
                    w: '64',
                  },
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: true,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              types_of_help: {
                contains: 'Private 1-on-1 instruction',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
          ],
          stepNameTo: 'parent_learningdifferences',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              types_of_help: {
                contains: 'Structured group instruction',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
          ],
          stepNameTo: 'newuser_classescamps_name_email_password',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              types_of_help: {
                contains: 'Not sure',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
          ],
          stepNameTo: 'newuser_classescamps_name_email_password',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              types_of_help: {
                contains: 'Self-guided w/ helpful tools',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
          ],
          stepNameTo: 'newuser_selfguided_name_email_password',
          stepNameElse: 'fallback_fullname',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'How much help do you think they need to achieve their goal?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_howmuchhelp',
          name: 'how_much_help_needed',
          choices: ['A lot of help', 'A moderate amount', 'Just a little', 'Not sure'],
          informationalContent: {
            _modelApiKey: 'information',
            name: "Any Product > Any Subject > Any User > We're certain you'll be satisfied... guaranteed",
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'We’re certain you’ll be satisfied with your experience and the results it will deliver—**guaranteed**.',
                illustration: {
                  alt: 'Thumbs up Icon',
                  filename: 'thumbs-up-right.svg',
                  url: 'https://llt.imgix.net/v1/1623190824-thumbs-up-right.svg',
                  width: 66,
                  height: 60,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
          ],
          stepNameTo: 'parent_learningdifferences',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'Does your student have an IEP, 504, or other accomodations?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_learningdifferences',
          name: 'learning_differences',
          choices: ['Yes', 'No', 'Evaluation in progress', 'Not sure'],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > LD > Parent > Review: My son has a learning difference',
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'My son has a learning difference, and his tutor is very patient with him. He is engaged 100% of the time. Varsity Tutors knows exactly what they are doing!',
                author: 'Doreen, Parent',
                illustration: {
                  alt: 'Feminine Cartoon Avatar',
                  filename: 'avatar-woman.svg',
                  url: 'https://llt.imgix.net/v1/1613491191-avatar-woman.svg',
                  width: 48,
                  height: 49,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              needs_help_with: {
                in: 'Test Prep, Academics, Other, Enrichment / Development',
              },
            },
          ],
          stepNameTo: 'parent_howsoon',
          stepNameElse: 'fallback_fullname',
        },
        {
          _modelApiKey: 'panel_how_soon',
          headline: 'How soon does your student need help?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_howsoon',
          name: 'how_soon',
          choices: {
            'Right away': 'Right away',
            'In a few weeks': 'In a few weeks',
            'Not sure': 'Not sure',
          },
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > DYK: Understanding your timeframe...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Understanding your timeframe helps us to develop a tailor-made **learning plan** just for you.',
                illustration: {
                  alt: 'Icon of a piece of paper with an ordered list',
                  filename: 'paper-ordered-list.svg',
                  url: 'https://llt.imgix.net/v1/1623190819-paper-ordered-list.svg',
                  width: 47,
                  height: 67,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'panel_full_name',
          headline: 'Alright! We can definitely help you.',
          content:
            "Let's finish your profile so we can start designing your student's personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              name: 'full_name',
              type: 'full_name',
              text: 'Full name',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_fullname',
          informationalContent: {
            _modelApiKey: 'information',
            name: "Any Product > Any Subject > Parent > Start with a conversation about student's goals and needs",
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  "We like to start with a **conversation about your student's goals and needs**. The more we know, the more we can help.",
                illustration: {
                  alt: 'Icon of square chat or speech bubbles',
                  filename: 'speech-bubbles-square.svg',
                  url: 'https://llt.imgix.net/v1/1623190820-speech-bubbles-square.svg',
                  width: 71,
                  height: 63,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              needs_help_with: {
                eq: 'Test Prep',
              },
            },
          ],
          stepNameTo: 'parent_testprep_zipcode',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Parent or Guardian",
              },
            },
            {
              needs_help_with: {
                in: 'Academics, Other',
              },
            },
          ],
          stepNameTo: 'parent_academicsother_zipcode',
          stepNameElse: 'fallback_zipcode',
        },
        {
          _modelApiKey: 'panel_zip_code',
          headline: 'Alright! We can definitely help you.',
          content:
            "Let's finish your profile so we can start designing your student's personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              name: 'zip_code',
              type: 'zip_code',
              text: 'Zip code',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_testprep_zipcode',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Test Prep > Any User > Studies show... instruction.... can result in 35% higher test scores...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Studies show live, personalized instruction can result in **35% higher test scores** than software-driven instruction.',
                illustration: {
                  alt: 'Bar graph showing improvement over time',
                  filename: 'graph-improvement.svg',
                  url: 'https://llt.imgix.net/v1/1623190815-graph-improvement.svg',
                  width: 66,
                  height: 64,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'newcontact_email',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_zip_code',
          headline: 'Alright! We can definitely help.',
          content:
            "Let's finish your profile so we can start designing your student's personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              name: 'zip_code',
              type: 'zip_code',
              text: 'Zip code',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'parent_academicsother_zipcode',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Academic > Any User > Study of tutoring students showed... increase... entire letter grade',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'A recent study of our tutoring students showed an **average increase of an entire letter grade**.',
                illustration: {
                  alt: 'Bar graph showing improvement over time',
                  filename: 'graph-improvement.svg',
                  url: 'https://llt.imgix.net/v1/1623190815-graph-improvement.svg',
                  width: 66,
                  height: 64,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'newcontact_email',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_form_input',
          headline:
            'Great! We have a wide selection of small group classes, summer camps, and free classes covering hundreds of enrichment topics.',
          content: 'Create a FREE account to get started.',
          explainer: '',
          inputFields: [
            {
              type: 'full_name',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
            {
              type: 'email',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
            {
              type: 'password',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'newuser_classescamps_name_email_password',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > DYK: We delivered 4,700,000 hours...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  "We delivered **4,700,000 hours of online instruction** last year. But who's counting?",
                illustration: {
                  alt: 'Icon of a laptop with a feminine avatar on the screen',
                  filename: 'laptop-avatar.svg',
                  url: 'https://llt.imgix.net/v1/1623190817-laptop-avatar.svg',
                  width: 77,
                  height: 54,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_submit_form',
          conditions: null,
          action: 'new_user',
          userType: 'homepage_client',
        },
        {
          _modelApiKey: 'action_redirect',
          conditions: null,
          url: 'custom',
          href: 'https://www.varsitytutors.com/classes/search?newuser=1&ref=homepage',
        },
        {
          _modelApiKey: 'panel_form_input',
          headline:
            'Sounds good! We have hundreds of free tools and resources for self-guided learning.',
          content: 'Create a FREE account to get started.',
          explainer: '',
          inputFields: [
            {
              type: 'full_name',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
            {
              type: 'email',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
            {
              type: 'password',
              text: '',
              name: '',
              explainer: '',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'newuser_selfguided_name_email_password',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Self-Study > Any Subject > Any User > Learners worked through 20,000,000+ practice problems last year',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content: 'Learners worked through **20,000,000+ practice problems** last year.',
                illustration: {
                  alt: 'Icon of a laptop with a feminine avatar on the screen',
                  filename: 'laptop-avatar.svg',
                  url: 'https://llt.imgix.net/v1/1623190817-laptop-avatar.svg',
                  width: 77,
                  height: 54,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_submit_form',
          conditions: null,
          action: 'new_user',
          userType: 'homepage_client',
        },
        {
          _modelApiKey: 'action_redirect',
          conditions: null,
          url: 'custom',
          href: '/learning-lab/?newuser=1&ref=homepage',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What grade level %phrases.are_you% in?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_grade_level',
          name: 'grade_level',
          choices: [
            'Elementary',
            'Middle School',
            'High School',
            'College / Graduate School',
            'Adult / Professional',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Student > We look at 100+ variables to create plan...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'We look at 100+ variables to create a **personalized learning plan** just for you.',
                illustration: {
                  alt: 'Icon of a piece of paper with an ordered list',
                  filename: 'paper-ordered-list.svg',
                  url: 'https://llt.imgix.net/v1/1623190819-paper-ordered-list.svg',
                  width: 47,
                  height: 67,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
          ],
          stepNameTo: 'student_needshelpwith',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'College / Graduate School, Adult / Professional',
              },
            },
          ],
          stepNameTo: 'student_collegeadult_whyneedshelp',
          stepNameElse: 'fallback_fullname',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What would you like to get help with today?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_needshelpwith',
          name: 'needs_help_with',
          choices: ['Academics', 'Test Prep', 'Enrichment / Development', 'Other'],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Student > Covering 3000+ subjects, we can connect you...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Covering **3,000+ subjects**, we can connect you with highly vetted experts, self-study tools, and more.',
                illustration: {
                  alt: 'Open book icon',
                  filename: 'book-open.svg',
                  url: 'https://llt.imgix.net/v1/1623190813-book-open.svg',
                  width: 67,
                  height: 66,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              needs_help_with: {
                eq: 'Test Prep',
              },
            },
          ],
          stepNameTo: 'student_testprep_typesofhelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              needs_help_with: {
                in: 'Academics, Other',
              },
            },
          ],
          stepNameTo: 'student_academicsother_whyneedshelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              needs_help_with: {
                in: 'Enrichment / Development',
              },
            },
          ],
          stepNameTo: 'student_enrichmentdev_typesofhelp',
          stepNameElse: 'fallback_fullname',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What type of help are you interested in?',
          content: '(Select all that apply)',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_testprep_typesofhelp',
          name: 'types_of_help',
          choices: [
            'Private 1-on-1 instruction',
            'Structured group instruction',
            'Self-guided w/ helpful tools',
            'Not sure',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Test Prep > Student > Review Lizzy: VT helped me find an approach... perfect score',
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'Varsity Tutors helped me find an approach that was right for me. I found the confidence I needed and ended up getting a perfect score!',
                author: 'Lizzy, Student',
                illustration: {
                  alt: 'Feminine Cartoon Avatar',
                  filename: 'avatar-woman.svg',
                  url: 'https://llt.imgix.net/v1/1613491191-avatar-woman.svg',
                  width: 48,
                  height: 49,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: true,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [],
          stepNameTo: 'student_howmuchhelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: "Which best describes why you're looking for help?",
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_academicsother_whyneedshelp',
          name: 'why_needs_help',
          choices: [
            'Struggling in class',
            'Hoping to get ahead',
            'Need to get a specific score/grade',
            'Other',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Assessments > Any Subject > Student > Our adaptive assessments help identify your strengths...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Our **adaptive assessments** help identify your strengths and weaknesses and generate a **"roadmap" to improvement**.',
                illustration: {
                  alt: 'Apple icon with a plus sign',
                  filename: 'apple-with-plus.svg',
                  url: 'https://llt.imgix.net/v1/1623190809-apple-with-plus.svg',
                  width: 67,
                  height: 64,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'student_howmuchhelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'What type of help are you interested in?',
          content: '(Select all that apply)',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_enrichmentdev_typesofhelp',
          name: 'types_of_help',
          choices: [
            'Private 1-on-1 instruction',
            'Structured group instruction',
            'Self-guided w/ helpful tools',
            'Not sure',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > Review: The online interface is awesome... Customer service is great...',
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'The online interface is awesome and has pretty much everything you need. Customer service is great and they even checked in to make sure everything was going well!',
                author: 'Marcos, Student',
                illustration: {
                  alt: 'Masculine Cartoon Avatar',
                  filename: 'avatar-man.svg',
                  url: 'https://llt.imgix.net/v1/1623259717-avatar-man.svg',
                  width: 48,
                  height: 49,
                  customData: {
                    h: '64',
                    w: '64',
                  },
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: true,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
            {
              types_of_help: {
                contains: 'Private 1-on-1 instruction',
              },
            },
          ],
          stepNameTo: 'student_learningdifferences',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
            {
              types_of_help: {
                contains: 'Structured group instruction',
              },
            },
          ],
          stepNameTo: 'newuser_classescamps_name_email_password',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
            {
              types_of_help: {
                contains: 'Not sure',
              },
            },
          ],
          stepNameTo: 'newuser_classescamps_name_email_password',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
            {
              needs_help_with: {
                eq: 'Enrichment / Development',
              },
            },
            {
              types_of_help: {
                contains: 'Self-guided w/ helpful tools',
              },
            },
          ],
          stepNameTo: 'newuser_selfguided_name_email_password',
          stepNameElse: 'fallback_fullname',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: "Which best describes why you're looking for help?",
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_collegeadult_whyneedshelp',
          name: 'why_needs_help',
          choices: [
            'Struggling with a subject',
            'Hoping to get ahead',
            'Preparing for a test',
            'Personal development',
            'Other',
          ],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Student > Covering 3000+ subjects, we can connect you...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Covering **3,000+ subjects**, we can connect you with highly vetted experts, self-study tools, and more.',
                illustration: {
                  alt: 'Open book icon',
                  filename: 'book-open.svg',
                  url: 'https://llt.imgix.net/v1/1623190813-book-open.svg',
                  width: 67,
                  height: 66,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'student_howmuchhelp',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: "How much help do you think you'll need to achieve your goal?",
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_howmuchhelp',
          name: 'how_much_help',
          choices: ['A lot of help', 'A moderate amount', 'Just a little', 'Not sure'],
          informationalContent: {
            _modelApiKey: 'information',
            name: "Any Product > Any Subject > Any User > We're certain you'll be satisfied... guaranteed",
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'We’re certain you’ll be satisfied with your experience and the results it will deliver—**guaranteed**.',
                illustration: {
                  alt: 'Thumbs up Icon',
                  filename: 'thumbs-up-right.svg',
                  url: 'https://llt.imgix.net/v1/1623190824-thumbs-up-right.svg',
                  width: 66,
                  height: 60,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
            {
              needs_help_with: {
                in: 'Test Prep, Academics, Other',
              },
            },
          ],
          stepNameTo: 'student_learningdifferences',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'College / Graduate School, Adult / Professional',
              },
            },
          ],
          stepNameTo: 'student_collegeadult_howsoon',
          stepNameElse: 'fallback_fullname',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'How soon do you need help?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_collegeadult_howsoon',
          name: 'how_soon',
          choices: ['Right away', 'In a few weeks', 'Not sure'],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Accounting > Student > Review: I went from really struggling in my accounting course... - Samantha',
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'I went from really struggling in my accounting course to getting an A! Couldn’t have done it without Varsity Tutors.',
                author: 'Samantha, Student',
                illustration: {
                  alt: 'Feminine Youth Cartoon Avatar',
                  filename: 'avatar-girl.svg',
                  url: 'https://llt.imgix.net/v1/1623259821-avatar-girl.svg',
                  width: 48,
                  height: 49,
                  customData: {
                    h: '64',
                    w: '64',
                  },
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'student_fullname',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'Do you have an IEP, 504, or other accomodations?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_learningdifferences',
          name: 'learning_differences',
          choices: ['Yes', 'No', 'Evaluation in progress', 'Not sure'],
          informationalContent: {
            _modelApiKey: 'information',
            name: "Any Product > Any Subject > Student > Review: Without VT, there's no way I would have...",
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'Without Varsity Tutors, there’s no way I would have been able to not only pass, but excel.',
                author: 'Caleb, Student',
                illustration: {
                  alt: 'Masculine Cartoon Avatar',
                  filename: 'avatar-man.svg',
                  url: 'https://llt.imgix.net/v1/1623259717-avatar-man.svg',
                  width: 48,
                  height: 49,
                  customData: {
                    h: '64',
                    w: '64',
                  },
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'student_howsoon',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_multiple_choice',
          headline: 'How soon do you need help?',
          content: '',
          explainer: '',
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_howsoon',
          name: 'how_soon',
          choices: ['Right away', 'In a few weeks', 'Not sure'],
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > DYK: Understanding your timeframe...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Understanding your timeframe helps us to develop a tailor-made **learning plan** just for you.',
                illustration: {
                  alt: 'Icon of a piece of paper with an ordered list',
                  filename: 'paper-ordered-list.svg',
                  url: 'https://llt.imgix.net/v1/1623190819-paper-ordered-list.svg',
                  width: 47,
                  height: 67,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
          checkboxes: false,
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'student_fullname',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_full_name',
          headline: 'Alright! We can definitely help.',
          content:
            "Let's finish your profile so we can start designing your personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              name: 'full_name',
              type: 'full_name',
              text: 'Full name',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_fullname',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Student > Start with a conversation about your goals and needs',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'We like to start with a **conversation about your goals and needs**. The more we know about you, the more we can help.',
                illustration: {
                  alt: 'Icon of square chat or speech bubbles',
                  filename: 'speech-bubbles-square.svg',
                  url: 'https://llt.imgix.net/v1/1623190820-speech-bubbles-square.svg',
                  width: 71,
                  height: 63,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
            {
              needs_help_with: {
                eq: 'Test Prep',
              },
            },
          ],
          stepNameTo: 'student_testprep_zipcode',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'Elementary, Middle School, High School',
              },
            },
            {
              needs_help_with: {
                in: 'Academics, Other',
              },
            },
          ],
          stepNameTo: 'student_academicsother_zipcode',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: [
            {
              user_role: {
                eq: "I'm a Student",
              },
            },
            {
              grade_level: {
                in: 'College / Graduate School, Adult / Professional',
              },
            },
          ],
          stepNameTo: 'student_collegeadult_zipcode',
          stepNameElse: 'fallback_zipcode',
        },
        {
          _modelApiKey: 'panel_zip_code',
          headline: 'Alright! We can definitely help.',
          content:
            "Let's finish your profile so we can start designing your personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              name: 'zip_code',
              type: 'zip_code',
              text: 'Zip code',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_testprep_zipcode',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Test Prep > Any User > Studies show... instruction.... can result in 35% higher test scores...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'Studies show live, personalized instruction can result in **35% higher test scores** than software-driven instruction.',
                illustration: {
                  alt: 'Bar graph showing improvement over time',
                  filename: 'graph-improvement.svg',
                  url: 'https://llt.imgix.net/v1/1623190815-graph-improvement.svg',
                  width: 66,
                  height: 64,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'newcontact_email',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_zip_code',
          headline: 'Alright! We can definitely help.',
          content:
            "Let's finish your profile so we can start designing your personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              name: 'zip_code',
              type: 'zip_code',
              text: 'Zip code',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_academicsother_zipcode',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Academic > Any User > Study of tutoring students showed... increase... entire letter grade',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  'A recent study of our tutoring students showed an **average increase of an entire letter grade**.',
                illustration: {
                  alt: 'Bar graph showing improvement over time',
                  filename: 'graph-improvement.svg',
                  url: 'https://llt.imgix.net/v1/1623190815-graph-improvement.svg',
                  width: 66,
                  height: 64,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'newcontact_email',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_zip_code',
          headline: 'Alright! We can definitely help.',
          content:
            "Let's finish your profile so we can start designing your personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              name: 'zip_code',
              type: 'zip_code',
              text: 'Zip code',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'student_collegeadult_zipcode',
          informationalContent: {
            _modelApiKey: 'information',
            name: "Any Product > Any Subject > Student > Review: Without VT, there's no way I would have...",
            body: [
              {
                _modelApiKey: 'information_review_avatar',
                content:
                  'Without Varsity Tutors, there’s no way I would have been able to not only pass, but excel.',
                author: 'Caleb, Student',
                illustration: {
                  alt: 'Masculine Cartoon Avatar',
                  filename: 'avatar-man.svg',
                  url: 'https://llt.imgix.net/v1/1623259717-avatar-man.svg',
                  width: 48,
                  height: 49,
                  customData: {
                    h: '64',
                    w: '64',
                  },
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_go_to',
          conditions: null,
          stepNameTo: 'newcontact_email',
          stepNameElse: '',
        },
        {
          _modelApiKey: 'panel_full_name',
          headline: 'What is your name?',
          content: '',
          explainer: '',
          inputFields: [
            {
              name: 'full_name',
              type: 'full_name',
              text: 'Full name',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'fallback_fullname',
          informationalContent: null,
        },
        {
          _modelApiKey: 'panel_zip_code',
          headline: 'What is your zip code?',
          content: '',
          explainer: '',
          inputFields: [
            {
              name: 'zip_code',
              type: 'zip_code',
              text: 'Zip code',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'fallback_zipcode',
          informationalContent: null,
        },
        {
          _modelApiKey: 'panel_email',
          headline: 'What is your email address?',
          content: '',
          explainer: '',
          inputFields: [
            {
              type: 'email',
              name: 'email',
              text: 'Email',
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'fallback_email',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > DYK: We delivered 4,700,000 hours...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  "We delivered **4,700,000 hours of online instruction** last year. But who's counting?",
                illustration: {
                  alt: 'Icon of a laptop with a feminine avatar on the screen',
                  filename: 'laptop-avatar.svg',
                  url: 'https://llt.imgix.net/v1/1623190817-laptop-avatar.svg',
                  width: 77,
                  height: 54,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'panel_phone_number',
          headline: 'What is your phone number?',
          content: '',
          explainer: '',
          inputFields: [
            {
              text: 'Phone number',
              name: 'phone_number',
              type: 'phone_number',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'phone_number',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > Welcome to Varsity Tutors...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  "**Welcome to Varsity Tutors!** Asking for help is a brave step, and we're glad you're taking it.",
                illustration: {
                  alt: 'Waving hand icon',
                  filename: 'waving-hand.svg',
                  url: 'https://llt.imgix.net/v1/1623190825-waving-hand.svg',
                  width: 77,
                  height: 62,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_submit_form',
          conditions: null,
          action: 'new_contact',
          userType: '',
        },
        {
          _modelApiKey: 'action_redirect',
          conditions: null,
          url: 'thank_you',
          href: '',
        },
        {
          _modelApiKey: 'panel_email',
          headline: 'Alright! We can definitely help.',
          content:
            "Let's finish your profile so we can start designing your student's personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              type: 'email',
              name: 'email',
              text: 'Email',
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'newcontact_email',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > DYK: We delivered 4,700,000 hours...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  "We delivered **4,700,000 hours of online instruction** last year. But who's counting?",
                illustration: {
                  alt: 'Icon of a laptop with a feminine avatar on the screen',
                  filename: 'laptop-avatar.svg',
                  url: 'https://llt.imgix.net/v1/1623190817-laptop-avatar.svg',
                  width: 77,
                  height: 54,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'panel_phone_number',
          headline: 'Alright! We can definitely help.',
          content:
            "Let's finish your profile so we can start designing your student's personalized learning solution.",
          explainer: '',
          inputFields: [
            {
              text: 'Phone number',
              name: 'phone_number',
              type: 'phone_number',
              required: true,
            },
          ],
          continueButton: {
            text: 'Continue',
            variant: 'primary',
            trigger: 'next',
          },
          backButton: {
            text: 'Back',
            variant: 'link',
            trigger: 'back',
          },
          stepName: 'newcontact_phonenumber',
          informationalContent: {
            _modelApiKey: 'information',
            name: 'Any Product > Any Subject > Any User > Welcome to Varsity Tutors...',
            body: [
              {
                _modelApiKey: 'information_illustration',
                content:
                  "**Welcome to Varsity Tutors!** Asking for help is a brave step, and we're glad you're taking it.",
                illustration: {
                  alt: 'Waving hand icon',
                  filename: 'waving-hand.svg',
                  url: 'https://llt.imgix.net/v1/1623190825-waving-hand.svg',
                  width: 77,
                  height: 62,
                  customData: {},
                  focalPoint: null,
                },
              },
            ],
          },
        },
        {
          _modelApiKey: 'action_submit_form',
          conditions: null,
          action: 'new_contact',
          userType: '',
        },
        {
          _modelApiKey: 'action_redirect',
          conditions: null,
          url: 'thank_you',
          href: '',
        },
      ],
      informationalContent: [],
      pushState: false,
    },
    leadFormI18n: {
      phrases: {
        you: 'you',
        your: 'your',
        do_you: 'do you',
        are_you: 'are you',
        will_you: 'will you',
        have_you: 'have you',
        would_you: 'would you',
        could_you: 'could you',
        did_you: 'did you',
        you_are: 'you are',
        i: 'I',
        im: "I'm",
        i_am: 'I am',
      },
      conditionalPhrases: [
        {
          condition: 'who_needs_help=/child/',
          phrases: {
            you: 'your child',
            your: "your child's",
            do_you: 'does your child',
            are_you: 'is your child',
            will_you: 'will your child',
            have_you: 'has your child',
            would_you: 'would your child',
            could_you: 'could your child',
            did_you: 'did your child',
            you_are: 'your child is',
            i: 'they',
            im: "they're",
            i_am: 'they are',
          },
        },
        {
          condition: 'who_needs_help=/other|employee|someone|friend/',
          phrases: {
            you: 'them',
            your: 'their',
            do_you: 'do they',
            are_you: 'are they',
            will_you: 'will they',
            have_you: 'have they',
            would_you: 'would they',
            could_you: 'could they',
            did_you: 'did they',
            you_are: 'they are',
            i: 'they',
            im: "they're",
            i_am: 'they are',
          },
        },
      ],
    },
  },
};

module.exports = placeholders;
