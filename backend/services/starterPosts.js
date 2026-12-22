// Original launch articles. Archive or edit from the blog manager.
export const blogs = [
  {
    title: 'What a hotel guest needs before calling reception',
    slug: 'hotel-website-checklist-srinagar-garhwal',
    category: 'Web design',
    summary:
      'Try this quick phone test on your hotel website. Can a traveller find the right room and send dates without calling twice?',
    content: `Imagine a family travelling to Srinagar Garhwal for the first time. They have three questions. Can four people stay in one room? Can they park near the entrance? Who can confirm a late check-in?

## Start with the questions guests already ask

For one week, ask reception to keep a tally of repeated questions without recording guest names or phone numbers. Start with the three most common questions. Put each answer beside the decision it affects.

- Show the maximum number of guests next to the room photographs.
- Place parking directions beside the map.
- Explain check-in hours beside the arrival date selector.

## Design the enquiry that reaches reception

A button that says “Enquire” can still leave the staff with a vague message. Ask guests to choose a room, arrival date, departure date and number of travellers. Let them check the summary before they send it.

> Deluxe room for 3 guests, arriving 14 May and leaving 16 May. Is parking available?

If staff must check availability, label the button **Request availability**. Reserve the word “confirmed” for a booking that the hotel has actually accepted.

## Test on an unfamiliar phone

Ask someone who has never visited the property to find the map, choose a room and prepare an enquiry. Watch where they pause. If they need to zoom into a photograph of a menu or copy a phone number, you have a concrete improvement to make.

[Discuss a booking website with CrafWeb](/contact?service=web-development)`,
  },
  {
    title: 'A first MERN project you can explain in an interview',
    slug: 'first-mern-project-booking-board',
    category: 'Coding academy',
    summary:
      'Build a booking board in four steps, from a static HTML layout to a small API that remembers reservations.',
    content: `A useful first full-stack project is a booking board for a coaching centre. Give it eight seats and two sessions. Your goal is to show which seats are available and keep the board accurate after a refresh.

## 1. Sketch the screen in HTML and CSS

Make a heading, a session selector and eight buttons. Label each button with a seat number and its status. Check that a keyboard user can reach every available seat. A short label such as “Reserved” keeps the status readable without relying on colour.

## 2. Add state with React

Store the selected session and chosen seat in state. Derive the number of remaining seats from the reservations. Change sessions several times and make sure the highlighted seat resets.

## 3. Write a small Express API

Start with two actions. The first lists reservations for a session. The second accepts a session and seat number. Validate both on the server and return a helpful message if a seat is already taken.

## 4. Save the reservation in MongoDB

Create a unique compound index on the session and seat number. Open two browser tabs and choose the same seat. One request should succeed. The other should show a clear message and refresh the board.

## Show your reasoning

Record a short demo. Explain where the page gets its data, what happens on refresh and how you tested two people choosing the same seat. Include these checks in your project README.

[Explore the MERN Stack course in Srinagar Garhwal](/academy/mern-stack)`,
  },
  {
    title: 'AI, machine learning or data science?',
    slug: 'choose-ai-machine-learning-data-science',
    category: 'Course guide',
    summary:
      'One travel desk, three different projects. See how the question you want to answer can guide your choice of course.',
    content: `Take a fictional travel desk in Garhwal. It receives enquiries, plans departures and answers questions about pickup locations. These tasks give you three ways to explore data and AI.

## Data science — what happened?

Create a small spreadsheet with a date, route, enquiry channel and booking status. Remove duplicates, group the rows by route and compare the share of enquiries that became bookings. Present the result as a chart with a short explanation of what you counted.

Choose [data science](/academy/data-science) if you enjoy spotting patterns and explaining them to others.

## Machine learning — what might happen next?

Try estimating next week’s demand using earlier weeks. Reserve the most recent weeks for testing. Compare your model with a simple guess that next week will look like last week. If the model performs worse, investigate before adding more complexity.

Explore [machine learning](/academy/machine-learning) if you like testing predictions and understanding errors.

## AI engineering — how can the team answer questions?

Write a short FAQ with pickup rules. Build an assistant that finds the relevant paragraph and includes the source in its answer. Ask a question that the FAQ cannot answer, then check that it directs the traveller to a person instead of inventing a pickup time.

Try [artificial intelligence](/academy/artificial-intelligence) if you like designing tools and checking how they behave.

For all three projects, use fictional records. You can practise the full workflow without putting real passenger details in a classroom dataset.`,
  },
].map((article, i) => ({
  ...article,
  publishedAt: new Date(Date.now() - i * 1000),
  status: 'Published',
  author: 'CrafWeb Team',
}))
