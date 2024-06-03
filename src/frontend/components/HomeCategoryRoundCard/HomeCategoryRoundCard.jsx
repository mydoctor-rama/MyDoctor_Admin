import React from 'react';
import './HomeCategoryRoundCard.css';





const HomeCategoryRoundCard = () => {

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
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
        {
            img: "https://s3-alpha-sig.figma.com/img/80c7/4f10/3603780c310eaf02983f84fd65136abe?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=dVRajahXkVItYGAunR0hY8vSagVUYbv3Z8vql9o6T9Agh772fBvsoxmbtORNK1JOPOEJCFKGqewsePSZpTKDaR8Etkxy6UA6EJIOlW27Fh6rqYf1SpNI9kcmGA982hhK4nNHDd3kbmu21KqUc7lJQ648bLEVyoaNfdH6SAQG16VpgFBti44BSHtguShVPB0UcwdYPmWHPGkyqjUuSl3~AI2DuKe1s9ycN-zRtsm0z10CCYUo1eKs7kY1QI5Hzq8nGDNmlN9qyx0Ox~dS1ee9sL11gMN~s~pjNMxlgu178mTvETnUEfjxmW3mMCt~pXWsXXv4T5kKq~BseBuzBzCsKA__",
            name: "category 3",
            uid: 3,
        },
    ];

    return (
        <>
            <div className='mainCon'>
                {categories.map((category, index) => (
                    <div className='cardCon'>
                        <img src={category.img} alt="" />
                        <p>{category.name}</p>
                    </div>
                ))}
            </div>
        </>
    );
};

export default HomeCategoryRoundCard;
