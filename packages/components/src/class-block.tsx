interface ClassBlockArgs {
  classIncludesList?: any[];
  classTypeList?: any[];
  fullDescription?: string;
  scheduleSummaryFrequency?: number;
  scheduleSummaryWeeks?: number;
}

function ClassBlock({
  scheduleSummaryWeeks,
  scheduleSummaryFrequency,
  fullDescription,
  classIncludesList,
  classTypeList,
}: ClassBlockArgs) {
  const columnClasses = 'col-span-4 md:col-span-8 xl:col-span-12';
  return (
    <>
      <div className={`class-schedule-summary ${columnClasses}`}>
        <div className="class-frequency">
          <svg fill="none" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.667 10.667h18.666V8H6.667v2.667z" fill="#E2F2F7"></path>
            <path
              d="M9.333 14.667H12v2.666H9.333v-2.666zm16-9.334H24V2.667h-2.667v2.666H10.667V2.667H8v2.666H6.667c-1.48 0-2.654 1.2-2.654 2.667L4 26.667a2.666 2.666 0 002.667 2.666h18.666c1.467 0 2.667-1.2 2.667-2.666V8c0-1.467-1.2-2.667-2.667-2.667zm0 21.334H6.667V13.333h18.666v13.334zm0-16H6.667V8h18.666v2.667zm-5.333 4h2.667v2.666H20v-2.666zm-5.333 0h2.666v2.666h-2.666v-2.666z"
              fill="#6C81BA"
            ></path>
          </svg>
          <p>{scheduleSummaryWeeks * scheduleSummaryFrequency} sessions</p>
          <p>{scheduleSummaryFrequency}x per week</p>
        </div>
        <div className="class-duration">
          <svg fill="none" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16 5.333C10.107 5.333 5.333 10.107 5.333 16S10.107 26.667 16 26.667 26.667 21.893 26.667 16 21.893 5.333 16 5.333zm5.667 16.2l-7-4.2v-8h2v7l6 3.56-1 1.64z"
              fill="#E2F2F7"
            ></path>
            <path
              d="M15.987 2.667C8.627 2.667 2.667 8.64 2.667 16s5.96 13.333 13.32 13.333c7.373 0 13.346-5.973 13.346-13.333S23.36 2.667 15.987 2.667zm.013 24c-5.893 0-10.667-4.774-10.667-10.667S10.107 5.333 16 5.333 26.667 10.107 26.667 16 21.893 26.667 16 26.667zm.667-17.334h-2v8l7 4.2 1-1.64-6-3.56v-7z"
              fill="#6C81BA"
            ></path>
          </svg>
          <p>1 hour each</p>
          <p>session duration</p>
        </div>
        <div className="class-size">
          <svg fill="none" height="32" width="32" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M16 17c2.173 0 4.093.52 5.653 1.2A3.98 3.98 0 0124 21.84V24H8v-2.147c0-1.573.907-3.013 2.347-3.64A13.921 13.921 0 0116 17zm-10.667.333C6.8 17.333 8 16.133 8 14.667 8 13.2 6.8 12 5.333 12a2.675 2.675 0 00-2.666 2.667c0 1.466 1.2 2.666 2.666 2.666zM6.84 18.8a9.31 9.31 0 00-1.507-.133c-1.32 0-2.573.28-3.706.773A2.681 2.681 0 000 21.907V24h6v-2.147c0-1.106.307-2.146.84-3.053zm19.827-1.467c1.466 0 2.666-1.2 2.666-2.666 0-1.467-1.2-2.667-2.666-2.667A2.675 2.675 0 0024 14.667c0 1.466 1.2 2.666 2.667 2.666zM32 21.907c0-1.08-.64-2.04-1.627-2.467a9.267 9.267 0 00-3.706-.773 9.31 9.31 0 00-1.507.133c.533.907.84 1.947.84 3.053V24h6v-2.093zM16 8c2.213 0 4 1.787 4 4s-1.787 4-4 4-4-1.787-4-4 1.787-4 4-4z"
              fill="#8FCBE0"
            ></path>
            <path
              d="M10.76 21.333c.12-.306.174-.52 1.214-.92A11 11 0 0116 19.667a11 11 0 014.027.746c1.027.4 1.08.614 1.213.92H10.76zM16 10.667c.734 0 1.334.6 1.334 1.333s-.6 1.333-1.334 1.333c-.733 0-1.333-.6-1.333-1.333s.6-1.333 1.333-1.333z"
              fill="#E2F2F7"
            ></path>
            <path
              d="M5.333 17.333C6.8 17.333 8 16.133 8 14.667 8 13.2 6.8 12 5.333 12a2.675 2.675 0 00-2.666 2.667c0 1.466 1.2 2.666 2.666 2.666zM6.84 18.8a9.31 9.31 0 00-1.507-.133c-1.32 0-2.573.28-3.706.773A2.681 2.681 0 000 21.907V24h6v-2.147c0-1.106.307-2.146.84-3.053zm19.827-1.467c1.466 0 2.666-1.2 2.666-2.666 0-1.467-1.2-2.667-2.666-2.667A2.675 2.675 0 0024 14.667c0 1.466 1.2 2.666 2.667 2.666zM32 21.907c0-1.08-.64-2.04-1.627-2.467a9.267 9.267 0 00-3.706-.773 9.31 9.31 0 00-1.507.133c.533.907.84 1.947.84 3.053V24h6v-2.093zM21.653 18.2c-1.56-.693-3.48-1.2-5.653-1.2-2.173 0-4.093.52-5.653 1.2C8.907 18.84 8 20.28 8 21.853V24h16v-2.147c0-1.573-.907-3.013-2.347-3.653zM10.76 21.333c.12-.306.173-.52 1.213-.92A11 11 0 0116 19.667a11 11 0 014.027.746c1.026.4 1.08.614 1.213.92H10.76zM16 10.667c.733 0 1.333.6 1.333 1.333s-.6 1.333-1.333 1.333-1.333-.6-1.333-1.333.6-1.333 1.333-1.333zM16 8c-2.213 0-4 1.787-4 4s1.787 4 4 4 4-1.787 4-4-1.787-4-4-4z"
              fill="#6C81BA"
            ></path>
          </svg>
          <p>6-9 students</p>
          <p>typical class size</p>
        </div>
      </div>
      <div className={`class-includes-list ${columnClasses}`}>
        <h3>What You’ll Learn!</h3>
        <ul>{classIncludesList}</ul>
      </div>
      <div className={`class-full-description ${columnClasses}`}>
        <h3>Class Description</h3>
        <p>{fullDescription}</p>
      </div>
      <div className={`class-about-list ${columnClasses}`}>
        <h3>About Small Group Classes</h3>
        <p>{classTypeList}</p>
      </div>
      <div className={`class-recommendations ${columnClasses}`}>
        <h3>You might also like:</h3>
        <p>To Do: Class_list / course recommendation widget</p>
      </div>
      <div className={`class-reviews ${columnClasses}`}>
        <h4>Parents &amp; students love Varsity Tutors.</h4>
      </div>
    </>
  );
}

export default ClassBlock;
