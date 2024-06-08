import "./home.css";
import HomeBanner from '../../components/HomeBanner/HomeBanner';
import SearchBar from '../../components/SearchBar/SearchBar';
import HomeCategoryRoundCard from '../../components/HomeCategoryRoundCard/HomeCategoryRoundCard';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import StoreCard from '../../components/StoreCard/StoreCard';
import { ScrollMenu, VisibilityContext } from "react-horizontal-scrolling-menu";
import "react-horizontal-scrolling-menu/dist/styles.css";

function Home() {
    const categories = [
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 1",
            uid: 1,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 2",
            uid: 2,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 4",
            uid: 4,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 5",
            uid: 5,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 6",
            uid: 6,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 7",
            uid: 7,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 8",
            uid: 8,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 9",
            uid: 9,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 10",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 11",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 12",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 13",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 14",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },

         {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },

        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 15",
            uid: 10,
        },
    ];


    return (
        <div className='homeCon'>
            <HomeBanner />
            <SearchBar />
            <HomeCategoryRoundCard categories={categories}/>

            <SectionHeader/>
            <div className="flexBx">
                <StoreCard />
                <StoreCard />
                <StoreCard />
                <StoreCard />
            </div>

        </div>
    )
}

export default Home