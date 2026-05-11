import QuoteTitle from "@/shared/ui/titles/quoteTitle";
import Quotes from "@/widgets/quote-page/Quotes";

export default function QuotePage() {
  return (
    <div className="pt-[110px] pb-[75px] w-full bg-bright">
      <div className="w-[86%] mx-auto flex flex-col gap-[60px]">
        <QuoteTitle
          titleWidth="xl:w-[411px] 2xl:w-[500px]"
          subTitleWidth="w-[500px] xl:w-[646px] 2xl:w-[770px] 3xl:w-[1000px]"
          title="We’ve put together three quotes for you."
          subTitle_1="We’ve created three landlord coverage packages to simplify the process
          so you can compare protection levels and choose the option that best
          fits your property and investment strategy."
          subTitle_2="Owners with properties managed by MYND receive access to the exclusive
          MYND Managed Advantage our most comprehensive coverage option."
        />

        {/* Select */}
        <div className="w-[340px] h-[40px] p-[10px] rounded-[8px] bg-white"></div>

        <Quotes />
      </div>
    </div>
  );
}
