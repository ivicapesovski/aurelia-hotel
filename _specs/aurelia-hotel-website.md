# Spec for aurelia-hotel-website

branch: claude/feature/aurelia-hotel-website

## Summary
A website for a hotel named Aurelia, built with only HTML, CSS and JavaScript. It presents the hotel to prospective guests and includes a form for booking a room. In this first version the booking form is visual only: it can be filled in, but it does not send, store or confirm a booking.

## Functional Requirements
- The site is built with plain HTML, CSS and JavaScript, with no frameworks, libraries, build step or backend.
- The hotel name "Aurelia" is clearly shown in the header and in the browser tab title.
- A header with navigation lets visitors jump to the main parts of the site.
- An opening (hero) section introduces the hotel and has a clear "Book a room" call to action that leads to the booking form.
- An about section briefly describes the hotel.
- A rooms section presents the available room types, each with a name, short description and price per night.
- An amenities section lists what the hotel offers to guests.
- A booking form collects:
  - full name
  - email address
  - phone number
  - check-in date
  - check-out date
  - number of guests
  - room type, matching the types shown in the rooms section
  - special requests (optional)
- The booking form has a submit button, but submitting does not send data, reload the page or claim that a booking was made.
- A footer shows the hotel's contact details and address.
- The layout works on mobile, tablet and desktop screen sizes.
- Form fields have visible labels, and the site can be used with a keyboard.
- Hotel details such as descriptions, prices and contact information are placeholder content until real content is provided.

## Possible Edge Cases 
- A visitor presses the submit button or the Enter key in the form: nothing is sent and the entered values are not lost.
- A check-out date earlier than or equal to the check-in date is entered. Validating this belongs to the later, functional version of the form.
- A check-in date in the past is entered. This is also left to the later version.
- Very narrow screens: navigation, room listings and form fields stay readable with no horizontal scrolling.
- JavaScript is disabled: the content stays readable, and using the form still does not lead to an error page or a false confirmation.
- Images fail to load: text remains readable and the layout stays intact.

## Acceptance Criteria 
- Opening the site directly in a modern browser shows the Aurelia website without any installation or server.
- The header, hero, about, rooms, amenities, booking form and footer are all present.
- Navigation links and the "Book a room" call to action take the visitor to the correct section.
- All booking fields listed above are present, labeled and can be filled in.
- Submitting the form does not send data, reload the page or show a booking confirmation.
- The site displays correctly at mobile, tablet and desktop widths.
- No errors appear in the browser console.

## Open Questions 
- Should the site be a single scrolling page or several pages? Single page.
- What visual style and colors should represent Aurelia? Is there a logo? #2391FF #FFF83F #FFCD54 #F70063
- What language should the content be in? English.
- Are there real room types, prices, photos and contact details to use? - One room only for 2 people.
- After pressing submit, should the visitor see a note that online booking is not available yet? yes.

## Testing Guidelines
Create a test file(s) in the ./tests folder for the new feature and create meaningful tests for the following cases, without going too heavy:
- All main sections are present on the page.
- Every navigation link and the "Book a room" call to action point to a section that exists.
- The booking form contains all the listed fields, each with a label.
- The room type choices in the form match the rooms shown in the rooms section.
- Submitting the form does not send data or reload the page.
