import Image from 'next/image';
import classNames from 'classnames';
import assetPath from './asset-path';

export interface CardArgs {
  classname?: string;
  details: string;
  eyebrow: string;
  headline: string;
  imgSrc: string;
  linkHref?: string;
  linkText: string;
}

function Card({
  imgSrc = '1639708674-chasingspacescienceandlifelessons.jpg',
  classname,
  headline,
  eyebrow,
  details,
  linkHref,
  linkText,
}: CardArgs) {
  const classes = classNames([
    classname,
    'h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden ease-in duration-75',
    'shadow-[0px_2px_2px_rgba(0,0,0,0.15)] hover:shadow[0px_10px_20px_rgba(0,0,0,0.10)]',
  ]);

  return (
    <>
      <div className={classes}>
        <Image
          alt="blog"
          className="lg:h-48 md:h-36 w-full object-cover object-center"
          height="300"
          src={assetPath(imgSrc)}
          unoptimized
          width="600"
        />
        <div className="p-6">
          {eyebrow && (
            <h4 className="tracking-widest text-xs title-font font-medium text-gray-400 mb-1 uppercase">
              {eyebrow}
            </h4>
          )}
          {headline && (
            <h3 className="title-font text-lg font-medium text-gray-900 mb-3">{headline}</h3>
          )}
          <p className="leading-relaxed mb-3">{details}</p>
          <div className="flex items-center flex-wrap ">
            {linkHref && (
              <a className="text-link inline-flex items-center md:mb-2 lg:mb-0" href={linkHref}>
                {linkText}
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5l7 7-7 7"></path>
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
