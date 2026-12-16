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
      <ReviewCard name="Kamran Qureshi" date="29 November 2026" stars={5}>
        Shoo Movers and Packers shifted our villa furniture over the weekend. Suliman kept things running smoothly, and the guys worked fast without scuffing any walls or doorways. Fair rates, will definitely use them again.
      </ReviewCard>
      <ReviewCard name="Bilal Siddiqui" date="18 November 2026" stars={5}>
        Booked them for our office shift and everything went to plan. Suliman arrived on schedule with a neat crew and moved all the desks, PCs, and boxes without scratching anything. Honest pricing and fast work.
      </ReviewCard>
      <ReviewCard name="Tariq Mahmood" date="4 November 2026" stars={5}>
        Moved my 2BHK from Al Nahda to JVC with Shoo Movers and Packers and it went really well. Suliman and his team wrapped all the glass and fragile pieces properly, dismantled and fixed the beds back up without losing a single screw, and charged the exact amount agreed on the phone.
      </ReviewCard>
      <ReviewCard name="Jack McLean" date="16 October 2026" stars={5}>
        Smooth move from start to finish. Suliman and his team got everything loaded and unloaded faster than I expected, and nothing got damaged.
      </ReviewCard>
      <ReviewCard name="Fawad Khan" date="25 September 2026" stars={5}>
        Used Shoo Movers and Packers last week and Suliman was super helpful and polite the whole time. Fair price and all our furniture arrived safely.
      </ReviewCard>
      <ReviewCard name="Myles Pereira" date="31 May 2025" stars={5}>
        Amazing job by Shoo Movers and Packers. Suliman and the crew turned up right on time and got straight to work, helping out with whatever extra bits needed doing. Good price and no messing around. I will definitely call them again and ask for Suliman and the same guys.
      </ReviewCard>
      <ReviewCard name="Didier Foussi" date="28 March 2025" stars={5}>
        Much faster than other movers I&apos;ve dealt with in Dubai. Suliman gave me a fair quote, showed up on time, and got everything moved without a single headache.
      </ReviewCard>
      <ReviewCard name="Muhammad Waqar" date="7 March 2025" stars={5}>
        Really decent, hardworking guys. Big thanks to Suliman and the crew for making our packing and shifting so easy. They were very respectful in the house and took real care with our stuff.
      </ReviewCard>
      <ReviewCard name="Rana Waqar" date="22 February 2025" stars={5}>
        Packing and shifting with Shoo Movers and Packers was easy and stress-free. Suliman and his team handled our home move properly, happy to recommend them.
      </ReviewCard>
      <ReviewCard name="WaQar YouN!s" date="22 January 2025" stars={4}>
        Very happy with how the move went. Suliman and his crew were polite, worked hard in the heat, and didn&apos;t complain once.
      </ReviewCard>
      <ReviewCard name="Ahsan Iqbal Raan" date="20 August 2024" stars={5}>
        Needed a budget-friendly move and Shoo Movers and Packers delivered. Suliman and the boys shifted all my things quickly with zero hassle.
      </ReviewCard>
    </>
  );
}
