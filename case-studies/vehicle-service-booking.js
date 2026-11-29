// Original Book2Book case study content and section links.
const vehicleBookingCase = {
  title: "Design a prototype for Bike/Car service booking app",
  tags: ["Customer Journey", "JTBD", "Prioritization", "User Persona"],
  sections: [
    {
      id: "block-13b62bee91c4421a86bdfe89fdde82ab",
      title: "Problem Statement",
      html: `
        <p>Design a mobile app for Bike/Car service booking app with full working prototype for both customer and service provider’s interface</p>
      `
    },
    {
      id: "block-97d5ad6d49544aa2aedb7ffbb40915ff",
      title: "Requirements",
      html: `
        <ul>
        <li>List all the possible features that can be incorporated into the app. </li>
        <li>Prioritize features as must-haves and nice to have with reasoning.</li>
        <li>A complete wireframe for the app with all the features in must-haves.</li>
        </ul>
      `
    },
    {
      id: "block-a50b2daef66b49d8ada38ea90b4ea4be",
      title: "High Level Approach",
      html: `
        <h3 id="block-f3a616c5c3bc4bcfa06a133585fa0664">Empathize:</h3>
        <p>Problem Statement</p>
        <p>Customer Persona and Journey Map</p>
        <p>Brainstorming all the pain points</p>
        <p>User Interviewing real-time users</p>
        <p>Survey for the users to validate pain points</p>
        <p>Grouping all the pain points identified</p>
        <h3 id="block-7ddffc4126644c2d935311bf87100869">Analyze and Solution</h3>
        <p>Business Model Canvas</p>
        <p>Competitor Analysis</p>
        <p>Assumptions and constraints</p>
        <p>Brainstorming all the possible solutions with respect to pain points</p>
        <p>Prioritization into Must have and Nice to have framework</p>
        <p>Reasoning for the prioritization of individual features</p>
        <p>Tradeoffs of the solution</p>
        <h3 id="block-2dabdd0549754cffa8c7cfb950dc06f2">Test</h3>
        <p>User flow and service provider flow</p>
        <p>KPIs for measuring success</p>
        <p>Paper Prototypes and screen sketches</p>
        <p>Wireframes for the  Must have features.</p>
      `
    },
    {
      id: "block-26424761e0fb41cc939e83c166bb1b25",
      title: "Lean Product Requirements Document: ",
      html: `
        <p>Bike/Car Service Booking App</p>
        <h3 id="block-2fc2d8c6172c4daca8d20769ba2831aa"><strong>Overview</strong></h3>
        <p>The Bike/Car Service Booking App is a mobile application that allows users to easily book bike/car servicing appointments with local service providers. The app aims to provide a seamless and convenient user experience for both service providers and customers. The primary goal of this app is to connect bike/car owners with local service providers and allow them to book appointments easily and quickly.</p>
        <h3 id="block-f48d8a54dc1f4464bc2f3379b95ac0c1">User Stories</h3>
        <ul>
        <li>As a vehicle owner, I want to be able to easily search for service providers in my area, view their availability, and book a service appointment.</li>
        <li>As a vehicle owner, I want to be able to view and manage my service history, including past appointments, upcoming appointments, and service records.</li>
        <li>As a service provider, I want to be able to receive service requests from customers, manage my availability and service offerings, and communicate with customers about their appointments.</li>
        </ul>
        <h3 id="block-a60657715b344f159da40afdaef5ec81">Functional Requirements</h3>
        <ol>
        <li>User Registration and Login:</li>
        <ul>
        <li>Users can register with the app using their email or social media accounts.</li>
        <li>Users can log in to the app using their registered credentials.</li>
        </ul>
        <li>Profile Management:</li>
        <ul>
        <li>Users can manage their profiles and keep their information updated.</li>
        <li>Users can view their service history.</li>
        </ul>
        <li>Service Provider Search:</li>
        <ul>
        <li>Users can search for service providers based on their location and service types.</li>
        <li>Users can view a list of service providers with their contact information and reviews.</li>
        </ul>
        <li>Service Provider Profile:</li>
        <ul>
        <li>Service providers can create a profile that includes their business information, services offered, and pricing.</li>
        <li>Service providers can update their profiles and manage their bookings.</li>
        </ul>
        <li>Booking Management:</li>
        <ul>
        <li>Users can schedule service appointments with service providers.</li>
        <li>Users can view and manage their upcoming and past appointments.</li>
        </ul>
        <li>Payment Integration:</li>
        <ul>
        <li>Users can make payments for services using the app.</li>
        <li>Service providers can receive payments through the app.</li>
        </ul>
        <li>Notifications:</li>
        <ul>
        <li>Users and service providers receive notifications regarding bookings, cancellations, and updates.</li>
        </ul>
        <li>Review and Rating:</li>
        <ul>
        <li>Users can rate and review the service providers.</li>
        <li>Service providers can view and manage their reviews and ratings.</li>
        </ul>
        </ol>
        <h3 id="block-955c3a5bae91406fa9985d4b1478c19d">Non-Functional Requirements</h3>
        <ol>
        <li>Performance: </li>
        <ul>
        <li>The app should be able to handle a large volume of service requests and appointments without any performance issues.</li>
        </ul>
        <li>Security: </li>
        <ul>
        <li>The app should be designed with secure login and data storage mechanisms to protect user data and prevent unauthorized access.</li>
        </ul>
        <li>Compliance: </li>
        <ul>
        <li>The app should comply with any relevant data privacy and security regulations.</li>
        </ul>
        <li>Accessibility: </li>
        <ul>
        <li>The app should be accessible to users with disabilities, including support for screen readers and other assistive technologies.</li>
        </ul>
        </ol>
        <h3 id="block-3a8fbadc3c264f64b6d8b9d33c1d3b62">Prototype Design</h3>
        <p>The Bike/Car Service Booking App will have a user-friendly interface with the following screens:</p>
        <ol>
        <li>Home Screen:</li>
        <ul>
        <li>The home screen will have options for bike/car service booking, service provider search, and user login/registration.</li>
        </ul>
        <li>Service Provider Search:</li>
        <ul>
        <li>The search screen will have filters for location and service type.</li>
        <li>The search results will display service provider profiles with their business information, services offered, and pricing.</li>
        </ul>
        <li>Service Provider Profile:</li>
        <ul>
        <li>The service provider profile screen will display the provider's information, services offered, pricing, and reviews.</li>
        <li>Users can book appointments with the provider through this screen.</li>
        </ul>
        <li>Booking Management:</li>
        <ul>
        <li>The booking management screen will display upcoming and past appointments.</li>
        <li>Users can cancel or reschedule appointments from this screen.</li>
        </ul>
        <li>Payment Integration:</li>
        <ul>
        <li>The payment screen will allow users to make payments for services.</li>
        </ul>
        <li>Notifications:</li>
        <ul>
        <li>The notification screen will display booking, cancellation, and update notifications for both users and service providers.</li>
        </ul>
        <li>Review and Rating:</li>
        <ul>
        <li>The review and rating screen will allow users to rate and review service providers.</li>
        <li>Service providers can view and manage their reviews and ratings.</li>
        </ul>
        </ol>
        <h3 id="block-833f7c60a0644b148f819d727408f758">Complete prototype including customer and service provider</h3>
        <a class="case-source-bookmark" href="https://www.figma.com/proto/qZSIidyM6P19p2spNzZ93E/2.1-Wireframe-for-customer-and-service-provider?page-id=0%3A1&amp;node-id=35%3A20371&amp;scaling=scale-down&amp;starting-point-node-id=35%3A20371&amp;show-proto-sidebar=1" target="_blank" rel="noopener">
          <span>
            <strong>2.1 Wireframe for customer and service provider</strong>
            <span class="case-source-bookmark-meta"><img src="assets/vehicle-service-booking/figma-icon.png" width="16" height="16" alt="" loading="lazy"> Last modified  by Figma ⋅  2 years ago</span>
          </span>
          <img class="case-source-bookmark-avatar" src="assets/vehicle-service-booking/figma-avatar.png" width="36" height="36" alt="" loading="lazy">
        </a>
        <h3 id="block-6a37d671b7ac4d66bf0cae5684a15aba">Individual screens and wireframes connectivity</h3>
        <a class="case-source-bookmark" href="https://www.figma.com/file/qZSIidyM6P19p2spNzZ93E/2.1-Wireframe-for-customer-and-service-provider?node-id=0%3A1&amp;t=MCTZb5oFirVwL4fI-1" target="_blank" rel="noopener">
          <span>
            <strong>2.1 Wireframe for customer and service provider</strong>
            <span class="case-source-bookmark-meta"><img src="assets/vehicle-service-booking/figma-icon.png" width="16" height="16" alt="" loading="lazy"> Last modified  by Figma ⋅  2 years ago</span>
          </span>
          <img class="case-source-bookmark-avatar" src="assets/vehicle-service-booking/figma-avatar.png" width="36" height="36" alt="" loading="lazy">
        </a>
        <h3 id="block-7b3e437b7af84ef7ab60cfd87d2f85be">Recommended Tech Stack:</h3>
        <p>Front-end Development:</p>
        <ul>
        <li>Mobile: React Native</li>
        <li>Web: React</li>
        </ul>
        <p>Back-end Development:</p>
        <ul>
        <li>Node.js</li>
        </ul>
        <p>Database:</p>
        <ul>
        <li>MongoDB</li>
        </ul>
        <p>Payment Integration:</p>
        <ul>
        <li>Stripe API</li>
        </ul>
        <p>Maps:</p>
        <ul>
        <li>Google Maps API</li>
        </ul>
        <p>Push Notifications:</p>
        <ul>
        <li>Firebase Cloud Messaging (FCM)</li>
        </ul>
        <p>Hosting:</p>
        <ul>
        <li>Mobile: Google Cloud Platform or Amazon Web Services (AWS)</li>
        <li>Web: Heroku or Amazon Web Services (AWS)</li>
        </ul>
        <h3 id="block-f1d2c436106b403ea6fb058b938427ec">Brainstormed ideas for the case study</h3>
        <p>Documentation of the workflow including all the possible features and their prioritization:</p>
        <a class="case-source-bookmark" href="https://www.figma.com/file/lI8nE6d0dXaLRiT5cpuSEa/1-Brainstorming-WorkBoard?node-id=0%3A1&amp;t=9NsLV40vqs7ctBdS-1" target="_blank" rel="noopener">
          <span>
            <strong>2.1 Brainstorming Work Board</strong>
            <span class="case-source-bookmark-meta"><img src="assets/vehicle-service-booking/figma-icon.png" width="16" height="16" alt="" loading="lazy"> Last modified  by Naveen Kumar Sundaramoorthy ⋅  4 years ago</span>
          </span>
          <img class="case-source-bookmark-avatar" src="assets/vehicle-service-booking/naveen-avatar.jpg" width="36" height="36" alt="" loading="lazy">
        </a>
        <h3 id="block-171a2d7437b04403a6f5af45ad384a2e">Conclusion</h3>
        <p>The Bike/Car Service Booking App will provide a seamless and convenient experience for bike/car owners to book servicing appointments with local service providers. The app's user-friendly interface and intuitive design will allow users to quickly search for service providers, book appointments, and make payments with ease. The app's review and rating system will also help users choose the best service providers in their area.</p>
        <p>Thanks for Reading. I am open to feedback or answering any queries. Feel free to reach out to me on <a href="https://www.linkedin.com/in/naveen521/">Linkedin</a></p>
        <p>With 💜 &amp; 💡</p>
        <p>Naveen</p>
      `
    },
  ]
};
