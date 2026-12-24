/** The wording of the booking page. The days and times are in src/config/site.ts. */
export const look = {
  title: "Come and look",
  text: "An hour in each house, up to {most} in a day. It’s free, and there’s nothing to sign.",
  houses: "Which houses?",
  who: "Who’s coming?",
  /** Comes after the four people with pens. */
  extra: "My mother",
  when: "When?",
  you: "And you are?",
  name: { label: "Name", example: "" },
  phone: { label: "Phone", example: "(407) 555-0100" },
  button: "See you there",
  sending: "One second",
  small: "We’ll text to confirm.",
  privacy: "What we do with your number",
  bringing: "We’ll bring your list",
  leave: "Leave the list at home",
  problems: {
    houses: "Pick at least one. Any one.",
    name: "What should we call you?",
    phone: "Ten digits, so we can text you.",
    day: "That day just filled up. Pick another one?",
  },
  /** What goes in the sky while the form's being filled in. */
  sky: {
    more: "and {count} more",
    nowhere: "Somewhere.",
    nobody: "Nobody yet.",
    all: "All {count} of us.",
  },
  done: {
    demo: "It’s on the calendar.",
    /** {when}, {name} and {start} are filled in. */
    demoText: "{when}, {name}. {start} Ines will text you the address and a photo of her car.",
    first: "We’ll start at {house}.",
    door: "We’ll meet you at the front door.",
    /** A live site can't see your calendar, so it doesn't promise the time until somebody has checked. */
    live: "Got it.",
    liveText:
      "You asked for {when}, {name}. Ines will text you today or tomorrow to say yes, or to find another time.",
    list: [
      "Wear shoes you can kick off.",
      "Bring a tape measure if you’re that sort of person.",
      "We’ve got the pens.",
    ],
    sample:
      "This is a sample website, so nothing was sent and nobody’s coming. On your site this goes straight to your inbox.",
    change: "Change something",
  },
  call: {
    title: "Rather just call?",
    text: "Walter picks up from eight till seven. If he’s in somebody’s kitchen he’ll call you back.",
  },
};
