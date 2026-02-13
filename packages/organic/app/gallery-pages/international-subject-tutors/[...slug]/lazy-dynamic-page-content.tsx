'use client';

import * as sharedStyles from '../../shared.css';

import { GridContainerProps } from '@nrdy-marketing-engine/grid-container/src/grid-container';
import { LinkList } from '@nrdy-marketing-engine/internal-links';
import LazySection from '@nrdy-marketing-engine/lazy/src/lazy-section';
import { CmsResult } from '@nrdy-marketing-engine/nsp/src/fetch-nsp-data';
import { TutorGalleryResult } from '@nrdy-marketing-engine/organic/app/types/tutor-gallery-result';
import dynamic from 'next/dist/shared/lib/dynamic';
import { useState } from 'react';

const GalleryDynamic = dynamic(() => import('../../components/gallery'));
const IntlLightDropdownsDynamic = dynamic(
  () => import('../../components/dropdowns/intl-light-dropdown')
);
const ComponentGroupDynamic = dynamic(() => import('../../../component-group'));
const LinkContainersDynamic = dynamic(
  () => import('@nrdy-marketing-engine/internal-links/src/link-containers')
);
const IntroTextDynamic = dynamic(() => import('../../components/intro-text'));
const GridContainerDynamic = dynamic(
  () => import('@nrdy-marketing-engine/grid-container/src/grid-container')
);
const BottomCtaDynamic = dynamic(() => import('../../components/bottom-cta'));
const MceContentDynamic = dynamic(() => import('../../components/mce-content'));

interface LazyDynamicPageContentProps {
  cms: CmsResult;
  currentPage: number;
  gridContainerProps: GridContainerProps;
  linkList: LinkList;
  locale: string;
  localeId: number;
  phoneNumber?: string;
  subject: string;
  totalPages: number;
  tutorGallery: TutorGalleryResult;
}

export default function LazyDynamicPageContent(props: LazyDynamicPageContentProps) {
  const [isFirstSectionInView, setIsFirstSectionInView] = useState(false);

  return (
    <>
      <LazySection setIsDependencyInView={setIsFirstSectionInView}>
        <IntlLightDropdownsDynamic localeId={props.localeId} subject={props.subject} />
        <GalleryDynamic
          currentPage={props.currentPage}
          totalPages={props.totalPages}
          tutorGallery={props.tutorGallery}
          url={`/${props.locale}/${props.subject}-tutors`}
        />
      </LazySection>

      <LazySection isDependencyInView={isFirstSectionInView}>
        <ComponentGroupDynamic>
          <IntroTextDynamic
            subject={props.tutorGallery?.subject_display_name}
            subjectData={props.cms.mceContent?.seoBody}
          >
            <GridContainerDynamic {...props.gridContainerProps} />
            <BottomCtaDynamic subject={props.tutorGallery?.subject_display_name}>
              <MceContentDynamic content={props.cms.mceContent?.seoFooter} />
            </BottomCtaDynamic>
          </IntroTextDynamic>
        </ComponentGroupDynamic>
        <div className={sharedStyles.linkBlocks}>
          <LinkContainersDynamic links={props.linkList} />
        </div>
      </LazySection>
    </>
  );
}
