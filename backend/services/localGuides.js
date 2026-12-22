// Only the relevant guide goes into a page's hydration data. Fees, address,
// course availability and published project names come from the CRM.
export const serviceGuides = {
  'web-development': {
    headline: 'What should a guest be able to do on a phone?',
    intro:
      'For a hotel in Srinagar Garhwal, we start with a guest comparing rooms while travelling. They need to see how many people fit, find the hotel on a map and ask about dates. We put those decisions together so the guest can send one useful enquiry.',
    steps: [
      [
        'Plan the pages',
        'Bring your room photos, menu or tour itinerary. We group them by the questions customers ask before calling.',
      ],
      [
        'Choose how to book',
        'A request form works when staff confirm availability. Instant booking also needs live inventory and a way to handle cancellations.',
      ],
      [
        'Test the handover',
        'Try a booking from your phone, check what reaches reception and practise changing a photo or price.',
      ],
    ],
    quote:
      'A brochure site, a site with an editable catalogue and a live booking system need different amounts of work. Tell us who will update the content and whether you take advance payments.',
    question: 'क्या मेरी पुरानी वेबसाइट और डोमेन इस्तेमाल हो सकते हैं?',
    answer:
      'हाँ। पहले हम मौजूदा पेज, डोमेन और होस्टिंग देखते हैं। अगर किसी पेज का पता बदलता है तो पुराने लिंक से नए पेज तक पहुँचने का रास्ता भी तय करते हैं।',
    project: 'Virasat Hotel',
    related: ['local-seo', 'ui-ux-design'],
    article: 'website-cost-srinagar-garhwal',
  },
  'custom-software': {
    headline: 'Follow a booking from enquiry to payment',
    intro:
      'If two staff members in Srinagar Garhwal both manage travel bookings over WhatsApp, it can be hard to tell who confirmed the last seat. We use a sample booking to decide which details belong on a shared dashboard.',
    steps: [
      [
        'Draw the workflow',
        'Walk us through a new request, a change of date and a cancellation. Use made-up customer details.',
      ],
      [
        'Decide who can edit',
        'Give the booking desk control of dates and reserve payment adjustments for the person handling accounts.',
      ],
      [
        'Check the exceptions',
        'Try two requests for one seat and a failed payment. Decide which booking stays open and who needs an alert.',
      ],
    ],
    quote:
      'The number of staff roles, reports, existing records to import and payment integrations shapes the estimate. A sample spreadsheet with private details removed is a useful starting point.',
    question: 'क्या पुराने Excel का डेटा आ सकता है?',
    answer:
      'पहले हम एक खाली नमूने में कॉलम और फ़ॉर्मेट जाँचते हैं। फिर तय करते हैं कि कौन से रिकॉर्ड लाने हैं और डुप्लिकेट कैसे पहचानने हैं।',
    project: 'UKYRO',
    related: ['app-development', 'ai-automation'],
  },
  'ai-automation': {
    headline: 'Which enquiries can an assistant answer safely?',
    intro:
      'A travel desk in Srinagar Garhwal may answer the same pickup questions every day. An assistant can look up the published itinerary, show the source and pass a change of route to a staff member.',
    steps: [
      [
        'Pick a narrow task',
        'Start with ten common questions and approved answers. Remove customer names and phone numbers from examples.',
      ],
      [
        'Define when to stop',
        'If departure details are missing or two documents disagree, send the question to the team for confirmation.',
      ],
      [
        'Review the pilot',
        'Compare answers against your reference sheet. Count incorrect replies and unnecessary handovers before expanding the service.',
      ],
    ],
    quote:
      'We estimate setup separately from recurring costs such as model usage and messaging. The number of documents, languages and daily requests matters.',
    question: 'क्या हर जवाब अपने आप ग्राहक को जाएगा?',
    answer:
      'शुरुआत में टीम जवाब देखकर भेज सकती है। किराये में बदलाव, रिफ़ंड या बुकिंग की पुष्टि जैसे काम कर्मचारी के पास रखे जा सकते हैं।',
    related: ['custom-software', 'web-development'],
  },
  'app-development': {
    headline: 'Design for the moment the signal drops',
    intro:
      'On a journey out of Srinagar Garhwal, a passenger may lose connectivity between selecting a seat and seeing the confirmation. We plan what the Android app should display at each stage so users can check the result before trying again.',
    steps: [
      [
        'Choose the first task',
        'Map one trip search from pickup to seat selection. Decide what a passenger can see before signing in.',
      ],
      [
        'Define booking states',
        'Show the difference between a pending request and a confirmed seat, including what to do after a timeout.',
      ],
      [
        'Try it on real devices',
        'Check small screens, slow connections and the Android back button with sample trips.',
      ],
    ],
    quote:
      'An existing API can reduce the backend work. Include any driver screens, admin controls, payments, notifications and Play Store release support in your brief.',
    question: 'क्या वेबसाइट और ऐप में एक ही बुकिंग दिखेगी?',
    answer:
      'अगर दोनों एक ही सर्वर से बुकिंग की जानकारी लेते हैं तो हाँ। पहले हम मौजूदा API और लॉगिन का तरीका जाँचेंगे।',
    project: 'UKYRO',
    related: ['custom-software', 'ui-ux-design'],
  },
  'ui-ux-design': {
    headline: 'Find where customers stop filling in the form',
    intro:
      'Bring one screen that causes repeated calls to your team in Srinagar Garhwal. We trace the path from the first tap to the confirmation and identify where a label, an unclear price or an extra step gets in the way.',
    steps: [
      [
        'Observe a task',
        'Ask someone to find a three-day tour and enquire about dates without giving them directions.',
      ],
      [
        'Prototype the difficult step',
        'Try a shorter form, clearer departure options and an error message next to the field that needs attention.',
      ],
      [
        'Hand off the design',
        'Document the phone layout, keyboard behaviour, loading state and confirmation for the developer.',
      ],
    ],
    quote:
      'The estimate depends on the number of distinct screens and states. Tell us if you need a design review, a clickable prototype or implementation as well.',
    question: 'क्या पूरी वेबसाइट दोबारा बनानी पड़ेगी?',
    answer:
      'अगर दिक्कत सिर्फ़ मेन्यू या फ़ॉर्म में है, तो पहले उसी हिस्से का नया डिज़ाइन बनाकर जाँच सकते हैं।',
    project: 'Kridha Tour and Travels',
    related: ['web-development', 'app-development'],
  },
  'local-seo': {
    headline: 'Can a nearby customer find the right entrance?',
    intro:
      'A customer searching for a class in Srinagar Garhwal needs the right town, floor, opening hours and a working phone number. We compare the website with the Google Business Profile and check the directions from a phone.',
    steps: [
      [
        'Check local details',
        'Compare the public name, category, map pin, address and phone number with what visitors see at the premises.',
      ],
      [
        'Answer a local question',
        'Give each distinct service a useful page with examples, service area and a clear next step.',
      ],
      [
        'Measure enquiries',
        'Review search terms and landing pages in Search Console alongside calls and enquiries reported by the business.',
      ],
    ],
    quote:
      'A single office and a business with multiple branches need different checks. Share your website and public listing links so we can identify the work involved.',
    question: 'क्या Google Maps पर पहला स्थान पक्का है?',
    answer:
      'नहीं। नतीजे ग्राहक की जगह और खोज के हिसाब से बदलते हैं। हम सही जानकारी, उपयोगी पेज और वास्तविक पूछताछ पर ध्यान देते हैं।',
    related: ['web-development', 'digital-marketing'],
  },
  'school-website': {
    headline: 'Make the next admission step clear to parents',
    intro:
      'For a school in Srinagar Garhwal, a parent should be able to find the right class, check documents and contact the office on a phone. We plan the admission page around those three tasks.',
    steps: [
      [
        'Organise the calendar',
        'Separate current notices from archived circulars and label each one with its date and class.',
      ],
      [
        'Keep enquiries simple',
        'Ask for only the information the office needs for a callback. Keep student records away from public pages.',
      ],
      [
        'Practise updates',
        'Have the office team publish a sample notice, replace a prospectus and remove an expired deadline.',
      ],
    ],
    quote:
      'Share the number of classes and languages, who approves notices and whether you need online applications or a private parent portal.',
    question: 'क्या स्कूल का स्टाफ खुद नोटिस लगा सकता है?',
    answer:
      'हाँ, एडमिन पैनल वाले विकल्प में स्टाफ को नोटिस लिखने और प्रकाशित करने की अलग-अलग अनुमति दी जा सकती है।',
    related: ['lms', 'web-development'],
  },
  lms: {
    headline: 'Give students a clear next lesson',
    intro:
      'A coaching centre in Srinagar Garhwal may run several batches of the same course. A learning management system can show each student the right lesson, due date and feedback without mixing batches.',
    steps: [
      [
        'Map one course',
        'Bring a sample week with a lesson, a worksheet and a short quiz. Decide what students see after joining.',
      ],
      [
        'Separate roles',
        'Students submit work, teachers review their own batches and administrators manage enrolment.',
      ],
      [
        'Test a full class',
        'Try a late submission, a rescheduled lesson and a student moving between batches before rollout.',
      ],
    ],
    quote:
      'Video storage, student numbers, live class integrations and assessment rules affect setup and monthly costs. Tell us where your current recordings are stored.',
    question: 'क्या रिकॉर्डेड क्लास और असाइनमेंट एक जगह मिलेंगे?',
    answer:
      'हाँ। हर पाठ के साथ वीडियो, अभ्यास और जमा करने की तारीख रख सकते हैं। वीडियो कहाँ होस्ट होंगे, यह सेटअप से पहले तय करेंगे।',
    related: ['school-website', 'custom-software'],
  },
  'digital-marketing': {
    headline: 'Connect a campaign to an actual enquiry',
    intro:
      'For a café, hotel or academy in Srinagar Garhwal, a useful campaign starts with one action. A hotel might want guests to ask about a room for specific dates. We work backwards from that request to the landing page and ad.',
    steps: [
      [
        'Choose the audience',
        'Separate travellers planning a stay from people nearby looking for lunch. Each group needs different information.',
      ],
      [
        'Match the page to the ad',
        'Send a room enquiry to room details with a date request. Send a restaurant visitor to the menu and directions.',
      ],
      [
        'Review the results',
        'Compare spend, relevant enquiries and confirmed bookings. Check why leads dropped out before increasing the budget.',
      ],
    ],
    quote:
      'Ask for a breakdown of content production, campaign management and the amount paid to the advertising platform. Bring your current monthly budget and target service.',
    question: 'क्या विज्ञापन का बजट और सर्विस फ़ीस अलग हैं?',
    answer:
      'विज्ञापन प्लेटफ़ॉर्म पर होने वाला खर्च और हमारी टीम का काम अलग मदें हैं। प्रस्ताव में दोनों का हिसाब देखकर बजट तय करें।',
    related: ['local-seo', 'web-development'],
  },
}

export const courseGuides = {
  'mern-stack': {
    headline: 'Build a room enquiry tracker',
    intro:
      'If you want to build both the screen a guest sees and the server that stores a request, start here. Use a fictional guesthouse in Srinagar Garhwal for this full stack web development exercise.',
    steps: [
      [
        'Design the form',
        'Create a mobile page in React where a guest chooses dates and a room type. Explain what happens when checkout comes before check-in.',
      ],
      [
        'Save a request',
        'Build an Express route in Node.js, validate the request and store it in MongoDB. Use sample contact details.',
      ],
      [
        'Demonstrate the flow',
        'Refresh the staff dashboard and find the same enquiry. Show how you would keep a double tap from creating a second request.',
      ],
    ],
    question: 'क्या बिना कोडिंग सीखे MERN शुरू कर सकता हूँ?',
    answer:
      'हाँ। शुरुआत HTML और CSS से होती है। JavaScript में फ़ॉर्म और डेटा समझने के बाद आप React और सर्वर पर काम करते हैं।',
    article: 'first-mern-project-booking-board',
  },
  'artificial-intelligence': {
    headline: 'Build a bilingual course assistant',
    intro:
      'Try this if you enjoy working with language and checking the answers an AI system gives. Imagine a student in Srinagar Garhwal asking about class timings in Hindi and then asking the same question in English.',
    steps: [
      [
        'Prepare a reference sheet',
        'Write sample course names, schedules and fees. Leave one detail out so you can test a question the assistant cannot answer.',
      ],
      [
        'Find the source',
        'Use Python to retrieve the relevant paragraph and include it with the answer so a student can check it.',
      ],
      [
        'Review mistakes',
        'Try questions in both languages. Record where the assistant mixes up two courses and where it should refer a student to a teacher.',
      ],
    ],
    question: 'AI प्रोजेक्ट में कोडिंग का क्या काम है?',
    answer:
      'Python से आप सही जानकारी खोजते हैं, उसे मॉडल तक पहुँचाते हैं और अलग-अलग सवालों पर उसके जवाब जाँचते हैं।',
    article: 'choose-ai-machine-learning-data-science',
  },
  'machine-learning': {
    headline: 'Predict demand for a shared ride',
    intro:
      'A driver planning trips from Srinagar Garhwal wants to estimate how many seats might fill tomorrow. This exercise suits students who like testing predictions and finding out why they go wrong.',
    steps: [
      [
        'Define the target',
        'Create fictional trips with departure day, time and seats booked. Use only details that would be available before departure.',
      ],
      [
        'Compare two predictions',
        'Start with the average of previous trips. Train a simple model in Python and test it on later dates.',
      ],
      [
        'Explain the errors',
        'Find the days when the estimate missed by more than two seats. Explain what extra information might help.',
      ],
    ],
    question: 'मॉडल सही काम कर रहा है या नहीं, कैसे पता चलेगा?',
    answer:
      'कुछ यात्राओं का डेटा अभ्यास से अलग रखेंगे। फिर मॉडल के अनुमान और असली सीटों का अंतर निकालकर पुराने औसत से तुलना करेंगे।',
    article: 'choose-ai-machine-learning-data-science',
  },
  'data-science': {
    headline: 'Find out which enquiries become bookings',
    intro:
      'If you like finding patterns in spreadsheets and explaining a decision with charts, try this exercise. A fictional hotel in Srinagar Garhwal receives calls, website requests and walk-ins. Which channel leads to the most bookings?',
    steps: [
      [
        'Clean the records',
        'Use Python to standardise dates and flag repeat enquiries. Keep a copy of the original sample file for comparison.',
      ],
      [
        'Compare channels',
        'Calculate bookings as a share of enquiries for each channel. Compare that rate with the total number of rooms booked.',
      ],
      [
        'Present a decision',
        'Make one chart for the hotel owner. Explain why a channel with two bookings from two enquiries still needs more data.',
      ],
    ],
    question: 'क्या Excel से शुरुआत कर सकते हैं?',
    answer:
      'हाँ। पहले टेबल में पंक्ति, कॉलम और खाली डेटा पहचानें। फिर वही काम Python और SQL से करके नतीजों की तुलना करें।',
    article: 'choose-ai-machine-learning-data-science',
  },
}

export const caseStudies = {
  'Virasat Hotel': {
    id: 'virasat-hotel',
    challenge:
      'A family needs to compare rooms and check dining options before calling reception.',
    solution:
      'The room gallery and restaurant menu sit on the same mobile site. Guests can send a booking request to the hotel, where staff confirm availability.',
    service: 'web-development',
  },
  'Kridha Tour and Travels': {
    id: 'kridha-tours',
    challenge:
      'A group planning Char Dham travel needs to agree on a route before asking for a quote.',
    solution:
      'The package catalogue breaks the journey into daily stops. Travellers can compare the plan and ask about their group through WhatsApp.',
    service: 'ui-ux-design',
  },
  UKYRO: {
    id: 'ukyro',
    challenge:
      'Drivers and passengers need a shared view of a trip and its available seats.',
    solution:
      'Drivers publish routes and availability. Passengers search for a journey, choose a seat and follow the booking through payment and confirmation.',
    service: 'app-development',
  },
  'Divine Kalptaru': {
    id: 'divine-kalptaru',
    challenge:
      'A prospective student needs to understand the difference between yoga programmes before applying.',
    solution:
      'Students can compare programme length, learn about the instructors and send an admission enquiry from the site.',
    service: 'web-development',
  },
  Rentify: {
    id: 'rentify',
    challenge:
      'A visitor looking to rent needs different information from someone buying an item.',
    solution:
      'Listings show the transaction type, photos and availability. Visitors can filter the catalogue before contacting a seller.',
    service: 'custom-software',
  },
}
