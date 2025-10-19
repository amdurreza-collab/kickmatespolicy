import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const contents = [
    "WHAT INFORMATION DO WE COLLECT?",
    "HOW DO WE PROCESS YOUR INFORMATION?",
    "WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?",
    "WHAT IS OUR STANCE ON THIRD-PARTY WEBSITES?",
    "DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?",
    "HOW LONG DO WE KEEP YOUR INFORMATION?",
    "HOW DO WE KEEP YOUR INFORMATION SAFE?",
    "WHAT ARE YOUR PRIVACY RIGHTS?",
    "CONTROLS FOR DO-NOT-TRACK FEATURES",
    "DO WE MAKE UPDATES TO THIS NOTICE?",
    "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?",
    "HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?",
  ];
  const points = [
    { title: "WHAT INFORMATION DO WE COLLECT?", description: "We collect personal information that you provide to us. We collect personal information that you voluntarily provide to us when you register on the Services, express an interest in obtaining information about us or our products and Services, when you participate in activities on the Services, or otherwise when you contact us.Personal Information Provided by You. The personal information that we collect depends on the context of your interactions with us and the Services, the choices you make, and the products and features you use. The personal information we collect may include the following : 1.Phone numbers 2.Names 3.Email 4.Addresses 5.Mailing addresses. We do not process sensitive information. We may collect data necessary to process your payment if you choose to make purchases, such as your payment instrument number, and the security code associated with your payment instrument. All payment data is handled and stored by AamarPay. If you use our application(s), we also may collect the following information if you choose to provide us with access or permission Geolocation Information. We may request access or permission to track location-based information from your mobile device, either continuously or while you are using our mobile application(s), to provide certain location-based services. If you wish to change our access or permissions, you may do so in your device's settings. We may request to send you push notifications regarding your account or certain features of the application(s). If you wish to opt out from receiving these types of communications, you may turn them off in your device's settings. This information is primarily needed to maintain the security and operation of our application(s), for troubleshooting, and for our internal analytics and reporting purposes. All personal information that you provide to us must be true, complete, and accurate" },
    { title: "HOW DO WE PROCESS YOUR INFORMATION?", description: " We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law. We may also process your information for other purposes with your consent. We process your personal information for a variety of reasons, depending on how you interact with our Services, including: To facilitate account creation and authentication and otherwise manage user accounts. We may process your information so you can create and log in to your account, as well as keep your account in working order. To deliver and facilitate delivery of services to the user. We may process your information to provide you with the requested service. To request feedback. We may process your information when necessary to request feedback and to contact you about your use of our Services. To send you marketing and promotional communications. We may process the personal information you send to us for our marketing purposes, if this is in accordance with your marketing preferences. You can opt out of our marketing emails at any time." },
    { title: "WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?", description: "We may share information in specific situations described in this section and/or with the following third parties. We may need to share your personal information in the following situations: Business Transfers. We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company. When we use Google Maps Platform APIs. We may share your information with certain Google Maps Platform APIs (e.g., Google Maps API, Places API). Google Maps uses GPS, Wi-Fi, and cell towers to estimate your location. GPS is accurate to about 20 meters, while Wi-Fi and cell towers help improve accuracy when GPS signals are weak, like indoors. This data helps Google Maps provide directions, but it is not always perfectly precise." },
    { title: "WHAT IS OUR STANCE ON THIRD-PARTY WEBSITES?", description: "We are not responsible for the safety of any information that you share with third parties that we may link to or who advertise on our Services, but are not affiliated with, our Services.The Services may link to third-party websites, online services, or mobile applications and/or contain advertisements from third parties that are not affiliated with us and which may link to other websites, services, or applications. Accordingly, we do not make any guarantee regarding any such third parties, and we will not be liable for any loss or damage caused by the use of such third-party websites, services, or applications. The inclusion of a link towards a third-party website, service, or application does not imply an endorsement by us. We cannot guarantee the safety and privacy of data you provide to any third-party websites. Any data collected by third parties is not covered by this Privacy Notice. We are not responsible for the content or privacy and security practices and policies of any third parties, including other websites, services, or applications that may be linked to or from the Services. You should review the policies of such third parties and contact them directly to respond to your questions." },
    { title: "DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?", description: "We may use cookies and other tracking technologies to collect and store your information.We may use cookies and similar tracking technologies (like web beacons and pixels) to gather information when you interact with our Services. Some online tracking technologies help us maintain the security of our Services and your account, prevent crashes, fix bugs, save your preferences, and assist with basic site functions.We also permit third parties and service providers to use online tracking technologies on our Services for analytics and advertising, including to help manage and display advertisements, to tailor advertisements to your interests, or to send abandoned shopping cart reminders (depending on your communication preferences). The third parties and service providers use their technology to provide advertising about products and services tailored to your interests which may appear either on our Services or on other websites.Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Notice." },
    { title: "HOW LONG DO WE KEEP YOUR INFORMATION?", description: "We keep your information for as long as necessary to fulfill the purposes outlined in this Privacy Notice unless otherwise required by law.We will only keep your personal information for as long as it is necessary for the purposes set out in this Privacy Notice, unless a longer retention period is required or permitted by law (such as tax, accounting, or other legal requirements). No purpose in this notice will require us keeping your personal information for longer than the period of time in which users have an account with us.When we have no ongoing legitimate business need to process your personal information, we will either delete or anonymize such information, or, if this is not possible (for example, because your personal information has been stored in backup archives), then we will securely store your personal information and isolate it from any further processing until deletion is possible." },
    { title: "HOW DO WE KEEP YOUR INFORMATION SAFE?", description: "We aim to protect your personal information through a system of organizational and technical security measures.We have implemented appropriate and reasonable technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other unauthorized third parties will not be able to defeat our security and improperly collect, access, steal, or modify your information. Although we will do our best to protect your personal information, transmission of personal information to and from our Services is at your own risk. You should only access the Services within a secure environment." },
    { title: "WHAT ARE YOUR PRIVACY RIGHTS?", description: "You may review, change, or terminate your account at any time, depending on your country, province, or state of residence.Withdrawing your consent: If we are relying on your consent to process your personal information, which may be express and/or implied consent depending on the applicable law, you have the right to withdraw your consent at any time. You can withdraw your consent at any time by contacting us by using the contact details provided in the section HOW CAN YOU CONTACT US ABOUT THIS NOTICE? below.However, please note that this will not affect the lawfulness of the processing before its withdrawal nor, when applicable law allows, will it affect the processing of your personal information conducted in reliance on lawful processing grounds other than consent. Account Information If you would at any time like to review or change the information in your account or terminate your account, you can: Log in to your account settings and update your user account. Upon your request to terminate your account, we will deactivate or delete your account and information from our active databases. However, we may retain some information in our files to prevent fraud, troubleshoot problems, assist with any investigations, enforce our legal terms and/or comply with applicable legal requirements. If you have questions or comments about your privacy rights, you may email us at kickmates.devs@gmail.com." },
    { title: "CONTROLS FOR DO-NOT-TRACK FEATURES", description: "Most web browsers and some mobile operating systems and mobile applications include a Do-Not-Track ('DNT') feature or setting you can activate to signal your privacy preference not to have data about your online browsing activities monitored and collected. At this stage, no uniform technology standard for recognizing and implementing DNT signals has been finalized. As such, we do not currently respond to DNT browser signals or any other mechanism that automatically communicates your choice not to be tracked online. If a standard for online tracking is adopted that we must follow in the future, we will inform you about that practice in a revised version of this Privacy Notice." },
    { title: "DO WE MAKE UPDATES TO THIS NOTICE?", description: "Yes, we will update this notice as necessary to stay compliant with relevant laws.We may update this Privacy Notice from time to time. The updated version will be indicated by an updated 'Revised' date at the top of this Privacy Notice. If we make material changes to this Privacy Notice, we may notify you either by prominently posting a notice of such changes or by directly sending you a notification. We encourage you to review this Privacy Notice frequently to be informed of how we are protecting your information." },
    { title: "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?", description: "If you have questions or comments about this notice, you may email us at kickmates.devs@gmail.com or contact us by post at:Bugs Bee ITBashundhara Rasidential AreaChittagong, Bangladesh 4100 Bangladesh" },
    { title: "HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?", description: "Based on the applicable laws of your country, you may have the right to request access to the personal information we collect from you, details about how we have processed it, correct inaccuracies, or delete your personal information. You may also have the right to withdraw your consent to our processing of your personal information. These rights may be limited in some circumstances by applicable law. To request to review, update, or delete your personal information, please fill out and submit data subject access request. save it to your mind" },
  ];
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Hide the intro screen after 3 seconds
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 2000); // 3000 ms = 3 seconds

    // Clean up the timer when the component is unmounted
    return () => clearTimeout(timer);
  }, []);
  return (<>
  
  
  {showIntro && (
        <div className="intro-container">
          <img
            src="/introgif.gif" // Replace this with the actual path to your GIF
            alt="Intro GIF"
            className="intro-gif"
          />
        </div>
      )}
          {!showIntro && (  <div className="privacy-policy">
 
      <div className="logo-container">
        <center> <img style={{ borderRadius: "20px" }}
          src="/playbee-04.jpg" // Replace this with the actual path to your logo
          alt="Logo"
          width="60%"

          className="logo-image"
        /></center>
      </div>
      <div className="privacy-policy">
        <h2>PRIVACY POLICY</h2>
        <p>Last updated November 29, 2024</p>
        <p>
          This Privacy Notice for <strong style={{ color: "#4CB562" }}>Kickmates</strong> ("we," "us," or "our"), describes how and why we might
          access, collect, store, use, and/or share ("process") your personal
          information when you use our services ("Services"), including when you:
        </p>
        <ul>
          <li>
            Download and use our mobile application (<strong style={{ color: "#4CB562" }}>Kickmates</strong>), or any
            other application of ours that links to this Privacy Notice
          </li>
          <li>
            Use <strong style={{ color: "#4CB562" }}>Kickmates</strong>. Kickmates is your ultimate destination for
            finding and booking indoor game venues with ease! Discover nearby
            turfs, explore available slots, and secure your preferred game time
            seamlessly. Whether you're a casual player or a pro, Kickmates ensures a
            hassle-free booking experience tailored to your needs.
            <br />
            <strong style={{ color: "#4CB562" }}>Key Features:</strong>
            <ul>
              <li>
                <strong style={{ color: "#4CB562" }}>Venue Discovery:</strong> Browse indoor game venues near
                you with detailed information.
              </li>
              <li>
                <strong style={{ color: "#4CB562" }}>Slot Booking:</strong> Choose your preferred time and book
                slots instantly.
              </li>
              <li>
                <strong style={{ color: "#4CB562" }}>Community Connection:</strong> Join chat groups to connect
                with players, share strategies, and plan games.
              </li>
              <li>
                <strong style={{ color: "#4CB562" }}>User-Friendly Interface:</strong> Navigate effortlessly to
                find and reserve your perfect play spot.
              </li>
            </ul>
          </li>
          <li>
            Engage with us in other related ways, including any sales, marketing,
            or events
          </li>
        </ul>
        <p>
          <strong style={{ color: "#4CB562" }}>Questions or concerns?</strong> Reading this Privacy Notice
          will help you understand your privacy rights and choices. We are
          responsible for making decisions about how your personal information is
          processed. If you do not agree with our policies and practices, please
          do not use our Services. If you still have any questions or concerns,
          please contact us at <strong style={{ color: "#4CB562" }}>kickmates.devs@gmail.com</strong>.
        </p>
        <h2>SUMMARY OF KEY POINTS</h2>
        <p>
          This summary provides key points from our Privacy Notice, but you can
          find out more details about any of these topics by clicking the link
          following each key point or by using our table of contents below to
          find the section you are looking for.
        </p>
        <ul>
          <li>
            <strong style={{ color: "#4CB562" }}>What personal information do we process?</strong> When you
            visit, use, or navigate our Services, we may process personal
            information depending on how you interact with us and the Services,
            the choices you make, and the products and features you use.
          </li>
          <li>
            <strong style={{ color: "#4CB562" }}>Do we process any sensitive personal information?</strong>{" "}
            Some of the information may be considered "special" or "sensitive" in
            certain jurisdictions, for example your racial or ethnic origins,
            sexual orientation, and religious beliefs. We do not process
            sensitive personal information.
          </li>
          <li>
            <strong style={{ color: "#4CB562" }}>Do we collect any information from third parties?</strong> We
            do not collect any information from third parties.
          </li>
          <li>
            <strong style={{ color: "#4CB562" }}>How do we process your information?</strong> We process your
            information to provide, improve, and administer our Services,
            communicate with you, for security and fraud prevention, and to
            comply with law. We may also process your information for other
            purposes with your consent. We process your information only when we
            have a valid legal reason to do so.
          </li>
          <li>
            <strong style={{ color: "#4CB562" }}>In what situations and with which parties do we share
              personal information?</strong> We may share information in specific
            situations and with specific third parties.
          </li>
          <li>
            <strong style={{ color: "#4CB562" }}>How do we keep your information safe?</strong> We have
            adequate organizational and technical processes and procedures in
            place to protect your personal information. However, no electronic
            transmission over the internet or information storage technology can
            be guaranteed to be 100% secure.
          </li>
          <li>
            <strong style={{ color: "#4CB562" }}>What are your rights?</strong> Depending on where you are
            located geographically, the applicable privacy law may mean you have
            certain rights regarding your personal information.
          </li>
          <li>
            <strong style={{ color: "#4CB562" }}>How do you exercise your rights?</strong> The easiest way to
            exercise your rights is by submitting a data subject access request,
            or by contacting us.
          </li>
        </ul>
      </div>


      <div className="privacy-points">
        <h2>Privacy Policy Highlights</h2>
        <div className="points-container">
          {points.map((point, index) => (
            <div key={index} className="point-card">
              <h3 className="point-title">
                <span className="point-number">{index + 1}.</span> {point.title}
              </h3>
              <p className="point-description">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>      )}
  </>
   

  );
}

export default App;
