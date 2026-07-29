/* =========================================================================
   VALLEY RACQUET — CONCEPT SITE CONFIG
   -------------------------------------------------------------------------
   Design concept prepared by The Switchboard Company.
   Every editable value lives here. The booking buttons currently open an
   in-page preview scheduler; going live means dropping in the real booking
   URL and nothing else on the site has to change.
   ========================================================================= */

window.SITE_CONFIG = {

  brand: {
    name: "Valley Racquet",
    shortName: "VR",
    tagline: "The Farmington Valley's Racquet Shop",
  },

  contact: {
    venueName: "Valley Racquet",
    address: "412 W Avon Rd., Avon, CT 06001",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Valley+Racquet+Avon+CT",
    phone: "860-404-2348",
    phoneHref: "tel:+18604042348",
    email: "info@valleyracquet.com",
  },

  booking: {
    court: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.valley-racquet.example/schedule",
      title: "Book Stringing",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Restringing", "meta": "24 hr \u00b7 your string or ours"}, {"name": "Demo racquet", "meta": "1 week \u00b7 credited at purchase"}, {"name": "Grip & customization", "meta": "Same day"}, {"name": "Fitting", "meta": "30 min \u00b7 in shop"}],
      fallbackEmail: {
        to: "info@valleyracquet.com",
        subject: "Book Stringing",
        body: "Hi Valley Racquet,\n\nI'd like to book. Here are my details:\n\n- Name:\n- Adult or junior:\n- Level:\n- Preferred days & times:\n\nThank you!",
      },
    },

    demo: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.valley-racquet.example/schedule",
      title: "Try a Racquet",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Restringing", "meta": "24 hr \u00b7 your string or ours"}, {"name": "Demo racquet", "meta": "1 week \u00b7 credited at purchase"}, {"name": "Grip & customization", "meta": "Same day"}, {"name": "Fitting", "meta": "30 min \u00b7 in shop"}],
      fallbackEmail: {
        to: "info@valleyracquet.com",
        subject: "Try a Racquet",
        body: "Hi,\n\nI'd like to register for Try a Racquet.\n\nThank you!",
      },
    },

    shop: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.valley-racquet.example/schedule",
      title: "Browse the Shop",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Restringing", "meta": "24 hr \u00b7 your string or ours"}, {"name": "Demo racquet", "meta": "1 week \u00b7 credited at purchase"}, {"name": "Grip & customization", "meta": "Same day"}, {"name": "Fitting", "meta": "30 min \u00b7 in shop"}],
      fallbackEmail: {
        to: "info@valleyracquet.com",
        subject: "Browse the Shop",
        body: "Hi,\n\nI'd like to register for Browse the Shop.\n\nThank you!",
      },
    },

    teams: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.valley-racquet.example/schedule",
      title: "Ask About Teams",
      subtitle: "Pick a time that works. Confirmed in a couple of taps.",
      services: [{"name": "Restringing", "meta": "24 hr \u00b7 your string or ours"}, {"name": "Demo racquet", "meta": "1 week \u00b7 credited at purchase"}, {"name": "Grip & customization", "meta": "Same day"}, {"name": "Fitting", "meta": "30 min \u00b7 in shop"}],
      fallbackEmail: {
        to: "info@valleyracquet.com",
        subject: "Ask About Teams",
        body: "Hi,\n\nI'd like to register for Ask About Teams.\n\nThank you!",
      },
    },

    secondary: {
      type: "embed",
      demo: true,
      embedUrl: "https://book.valley-racquet.example/schedule",
      title: "Find Us in Avon",
      subtitle: "412 West Avon Road, with parking out front and someone who actually plays behind the counter.",
      services: [{"name": "Restringing", "meta": "24 hr \u00b7 your string or ours"}, {"name": "Demo racquet", "meta": "1 week \u00b7 credited at purchase"}, {"name": "Grip & customization", "meta": "Same day"}, {"name": "Fitting", "meta": "30 min \u00b7 in shop"}],
      fallbackEmail: {
        to: "info@valleyracquet.com",
        subject: "Find Us in Avon",
        body: "Hi Valley Racquet,\n\nI'm interested in Find Us in Avon.\n\nThank you!",
      },
    },
  },
};
