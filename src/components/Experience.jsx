import {
    VerticalTimeline,
    VerticalTimelineElement
  } from "react-vertical-timeline-component";
  import "react-vertical-timeline-component/style.min.css";

  import React from 'react'
  const WorkIcon = () => <></>;
  const Experience = () => {
    return (
      <div style={{ maxWidth: "90vw", margin: "0 auto", padding: "20px" }}>Experience

        <VerticalTimeline>

        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          contentArrowStyle={{ borderRight: "7px solid  #A91D3A" }}
          date="Mar 2025 - Present"
          iconStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          icon={<WorkIcon />}
        >
          <h3 className="vertical-timeline-element-title"> WebsCare (Pvt.) Ltd. </h3>
          <h4> Android Development Team Lead</h4>
          <p>
         Leading a team of <span>5 Android developers </span>on multiple client projects.

Building modern, scalable Android apps using Kotlin, Hilt, and Clean Architecture.

Conducting code reviews, planning sprints, and mentoring junior devs.

Improved app performance by 35% through layout optimization and efficient API handling.

Managing QA testing, versioning, and Play Console publishing for all releases.
          </p>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          contentArrowStyle={{ borderRight: "7px solid  #A91D3A" }}
          date=" Mar 2024 - Sep 2024
"
          iconStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          icon={<WorkIcon />}
        >
          <h3 className="vertical-timeline-element-title">  Gamican (Pvt.) Ltd.
</h3>
<h4>Sr. Android Developer</h4>
          <p>
Developed high-traffic mobile apps using<span> Kotlin, MVVM,</span> and Room DB.

Integrated Firebase (Auth, Crashlytics, Messaging) for analytics and stability.

Optimized startup time by 30% with lazy loading and background threading.

Collaborated with designers to refine layouts, transitions, and accessibility.

          </p>
        </VerticalTimelineElement>
         <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          contentArrowStyle={{ borderRight: "7px solid  #A91D3A" }}
          date="Feb 2023 – Feb 2024

"
          iconStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          icon={<WorkIcon />}
        >
          <h3 className="vertical-timeline-element-title"> Light House Solutions
</h3>
<h4>Sr. Android Developer</h4>
          <p>
Delivered custom Android apps for logistics and <span>e-commerce</span> sectors.

Designed modular UI components and ensured API-level compatibility.

Managed Git branching and version control for multi-developer projects.

Supported QA and assisted new engineers during onboarding.

          </p>
        </VerticalTimelineElement>
          <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          contentArrowStyle={{ borderRight: "7px solid  #A91D3A" }}
          date="(2020 – 2023)


"
          iconStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          icon={<WorkIcon />}
        >
          <h3 className="vertical-timeline-element-title">Previous Experience
<h4>AppQueue & Beta Angels</h4>

</h3>
          <p>
Built <span>10+ native Android apps</span> using Kotlin, Java, and XML layouts.

Implemented in-app purchases, push notifications, and offline caching.

Focused on smooth UX, memory optimization, and bug-free deployment.


          </p>
        </VerticalTimelineElement>
        
  
       
        {/* <VerticalTimelineElement
          className="vertical-timeline-element--work"
          contentStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          contentArrowStyle={{ borderRight: "7px solid  #A91D3A" }}
          date="31/05/2022  - present"
          iconStyle={{ background: "#A91D3A", color: "#A91D3A" }}
          icon={<WorkIcon />}
        >
          <h3 className="vertical-timeline-element-title">Mobile application developer Intern</h3>
          <h4 className="vertical-timeline-element-subtitle">Enfotrix, Sargodha</h4>
          <p>
       
          </p>
        </VerticalTimelineElement> */}
      </VerticalTimeline></div>
    )
  }
  
  export default Experience