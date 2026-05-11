import QuoteTitle from "@/shared/ui/titles/quoteTitle";
import BindForm from "@/widgets/bind-page/BindForm";

export default function BindPage() {
  return (
    <div className="w-[86%] mx-auto py-[70px] xl:py-[93px] 2xl:py-[110px] 3xl:py-[140px] flex items-start justify-between">
      <div className="w-[408px] xl:w-[513px] 2xl:w-[625px] 3xl:w-[790px]">
        <QuoteTitle
          title="Mynd Managed Advantage"
          subTitle_1="Because your property is managed by Mynd, you have access to this specialized landlord insurance program built to provide comprehensive protection and competitive pricing for Mynd owners."
          subTitle_2="This program is not available to the general marketplace. Let’s get your policy finalized we just need a few additional details."
          subTitleWidth=""
          titleWidth=""
        />
      </div>

      {/* form div */}
      <div className="w-[408px] xl:w-[513px] 2xl:w-[625px] 3xl:w-[790px]">
        <BindForm />
      </div>
    </div>
  );
}
