import { ReviewCard } from "@/components/reviews/review-card";

/**
 * The review cards, newest first. These are the SHOO Movers and Packers
 * reviews, kept as supplied for now (the owner will replace them with
 * Noble's own). Swap the cards here and keep the count in step with the
 * slider animation in app/globals.css (.reviews-track): it is written for
 * 11 cards.
 */
export function ReviewCards() {
  return (
    <>
      <ReviewCard
        name="Adnan Malik"
        date="12 December 2026"
        stars={5}
        avatar="/ava/11.jpg"
      >
        We shifted our villa furniture over the weekend and Gohar Yousaf kept
        everything on track. The guys moved fast and didn&apos;t leave a single
        scuff on the walls or door frames. Price was reasonable too, I&apos;d
        hire them again.
      </ReviewCard>

      <ReviewCard
        name="Usman Farooq"
        date="26 November 2026"
        stars={5}
        avatar="/ava/19.jpg"
      >
        Hired noble movers to shift our office. Gohar Yousaf got there right
        when he said he would and the crew moved all the desks, PCs, and archive
        boxes without scratching a thing. Quick job and no surprise charges at
        the end.
      </ReviewCard>
      <ReviewCard
        name="Naveed Iqbal"
        date="11 November 2026"
        stars={5}
        avatar="/ava/22.jpg"
      >
        Moved from a 2BHK in Al Nahda over to JVC last week. They wrapped all
        the glass and fragile items properly, took the beds apart, and put them
        back together without losing a single screw. Best part was paying the
        exact rate Gohar Yousaf quoted me on the phone.
      </ReviewCard>
      {/* 2 */}
      <ReviewCard
        name="
Sarah Khalid"
        date="24 October 2026"
        stars={5}
        avatar="/ava/29.jpg"
      >
        Quick, straightforward move. Gohar Yousaf and the lads loaded and
        unloaded way faster than I thought they would and nothing turned up
        broken.
      </ReviewCard>

      <ReviewCard
        name="Hamza Raza"
        date="6 October 2026"
        stars={5}
        avatar="/ava/32.jpg"
      >
        Booked them a week ago and honestly Gohar Yousaf was so polite and easy
        to deal with throughout. Fair quote and all our furniture made it to the
        new place in one piece.
      </ReviewCard>

      <ReviewCard
        name="Gareth Gomes"
        date="18 September 2026"
        stars={5}
        avatar="/ava/44.jpg"
      >
        Solid work from noble movers. The crew showed up on time, got straight
        to it, and didn&apos;t mind helping with a few extra bits that needed
        shifting. Straightforward pricing. Next time I move I&apos;m definitely
        asking for Gohar Yousaf and this same crew.
      </ReviewCard>

      <ReviewCard
        name="Olivier Laurent"
        date="21 August 2026"
        stars={5}
        avatar="/ava/54.jpg"
      >
        Way faster than the last couple of movers I&apos;ve used in Dubai. Gohar
        Yousaf sent a fair quote, turned up when promised, and got the whole
        place moved with zero drama.
      </ReviewCard>

      <ReviewCard
        name="Imran Sheikh"
        date="29 July 2026"
        stars={5}
        avatar="/ava/68.jpg"
      >
        Very decent, hardworking team. Thanks to Gohar Yousaf and the guys for
        sorting out our packing and shifting so quickly. They were respectful
        inside the apartment and actually took care with our things instead of
        rushing it.
      </ReviewCard>

      <ReviewCard
        name="Zubair Akhtar"
        date="17 June 2026"
        stars={5}
        avatar="/ava/86.jpg"
      >
        Our home move went really well with noble movers. Gohar Yousaf&apos;s
        team handled everything properly and saved us a lot of running around.
        Gladly recommend them.
      </ReviewCard>
      <ReviewCard
        name="Fatima Hussein"
        date="9 May 2026"
        stars={4}
        avatar="/ava/90.jpg"
      >
        Happy overall with how the shift went. The crew was polite, kept pushing
        through the Dubai heat, and didn&apos;t complain once. Good team.
      </ReviewCard>
      {/* 4 */}
      <ReviewCard
        name="Sohail Butt"
        date="14 March 2026"
        stars={5}
        avatar="/ava/52.jpg"
      >
        I was looking for something that wouldn&apos;t break the bank and they
        came through. Gohar Yousaf and the boys got all my stuff shifted fast
        without any hassle.
      </ReviewCard>
    </>
  );
}
