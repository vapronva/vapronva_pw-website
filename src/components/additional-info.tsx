import { Fragment } from "react";

import Card from "~/components/card";

const songQuotes = [
  { video: "dCWCo4S1-to&t=13s", quote: "Komm mir nich mit AGBs" },
  {
    video: "Lq9eqHDKJPE&t=80s",
    quote: "Sparks light the flame, so don't wait start a fire today!",
  },
  {
    video: "a51VH9BYzZA&t=145s",
    quote: "Can tomorrow never come, can it please stay away?",
  },
  { video: "oA0CpI0vCK4&t=162s", quote: "I'm here, I am nameless" },
  { video: "btoWzeEk5bc&t=129s", quote: "Someday, like a blooming flower" },
  {
    video: "IsraVV__oG8&t=58s",
    quote: "It seems simple on the surface, just to go and find a purpose",
  },
  {
    video: "JNsYaefCe-Y&t=206s",
    quote: "All of me doesn't wanna cross that line",
  },
  {
    video: "DeWUMKgwRig&t=68s",
    quote: "Is it a scandal if you try and screw it up sometimes",
  },
  { video: "IFPKIbEZJUU&t=39s", quote: "There's something within your shadow" },
  { video: "9KAQaKydqA0&t=71s", quote: "When we should be daydreamers" },
  {
    video: "Kybi1q3rjdk&t=31s",
    quote: "Since a fake must work to keep on improving",
  },
  {
    video: "MQtjNI-Nkd0&t=262s",
    quote:
      "Life's too short to waste it on being withdrawn; life's too short to waste it at all",
  },
];

export default function AdditionalInfo() {
  return (
    <Card className="mt-3 shadow-[#445925]/10 [--card-photo:url(https://cdn.engineering/vapronva-pw/images/idminebg/sh-a792-3.jpeg)] sm:mt-6 sm:p-6 [&_a]:transition [&_a]:hover:drop-shadow-glow_sm_2">
      <p className="[&_a]:drop-shadow-glow_sm">
        <a href="https://en.pronouns.page/@vapronva">Pronouns.page</a>.{" "}
        <a href="https://beatleader.com/u/76561199227681806">BeatLeader</a>. I
        am right-handed. I hear Laurel, not Yanny. My{" "}
        <a href="https://cdn.engineering/vapronva-pw/images/pfp/original/new-2022-hkc-out.png">
          profile pic
        </a>{" "}
        was <i>enhanced</i> by <a href="https://kc.is.being.pet">kc</a>. I am a{" "}
        <a href="https://www.youtube.com/watch?v=_594mPXoHMI&t=58s">
          quiche eater
        </a>
        . I miss "ML"… I love{" "}
        <a href="https://en.wikipedia.org/wiki/Dash#Em_dash">em dashes</a> so
        much. White chocolate —{" "}
        <a href="https://www.youtube.com/watch?v=-FrpuPLYnvY">so good</a>. I
        like water and have taste-tested multiple dozens of brands.
      </p>
      <p className="mt-2 text-sm leading-none font-light tracking-tight">
        Favourite song quotes:{" "}
        {songQuotes.map(({ video, quote }, index) => (
          <Fragment key={video}>
            {index > 0 ? " / " : null}
            <a href={`https://www.youtube.com/watch?v=${video}`}>"{quote}"</a>
          </Fragment>
        ))}{" "}
        and many more.
      </p>
    </Card>
  );
}
