import ImageWithLoader from "../components/ImageWithLoader";
import Plans from "../components/Plans";
import Button from "../components/PrimaryBtn";
import Testimonials from "../components/Testimonials";

export default function Home() {

    return (
        <>
            <section className="px-6 md:px-16 py-16">
                <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

                    <div>
                        <h1 className="font-semibold text-3xl md:text-6xl text-(--primary-color) leading-tight mb-2">
                            Stay Connected. <br /> Powered by EZ Mobile.
                        </h1>

                        <p className="text-md font-bold mb-2">
                            Affordable, reliable, and fast mobile service with EZ Mobile.
                        </p>

                        <h3 className="md:text-3xl text-2xl text-(--secondary-color) font-bold mb-2">
                            Discover the EZ Mobile Advantage
                        </h3>

                        <p className="text-lg mb-6">
                            Enjoy unlimited talk & text, fast nationwide coverage, and flexible mobile plans designed to keep you connected anytime, anywhere with EZ Mobile.
                        </p>

                        <div className="flex gap-4">
                            <Button to="/plan" text="Get Started" />
                        </div>
                    </div>

                    <div>
                        <ImageWithLoader
                            src="/assets/home-1.png"
                            alt="Home 1"
                            className="w-full max-w-md lg:max-w-full"
                        />
                    </div>

                </div>
            </section>

            <section className="px-6 md:px-16 py-6">
                <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

                    <div>
                        <ImageWithLoader
                            src="/assets/home-2.png"
                            alt="Home 2"
                            className="w-full max-w-md lg:max-w-full"
                        />
                    </div>

                    <div>
                        <h1 className="font-semibold text-3xl md:text-5xl text-(--primary-color) leading-tight mb-2">
                            Welcome to EZ Mobile
                        </h1>

                        <p className="text-md font-bold mb-2">
                            Stay connected with flexible mobile plans built for your everyday needs.
                        </p>

                        <h3 className="text-xl text-(--secondary-color) font-bold mb-2">
                            Fast, simple, and reliable mobile service.
                        </h3>

                        <p className="text-lg mb-6">
                            With EZ Mobile, you can easily manage your account, explore plans, add more data, and enjoy seamless nationwide connectivity anytime, anywhere.
                        </p>

                        <div className="flex gap-4">
                            <Button to="/plan" text="Explore Plans" />
                        </div>
                    </div>

                </div>
            </section>

            <Plans />

            <section className="px-6 md:px-16 py-6">
                <div className="grid lg:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">

                    <div>
                        <h1 className="font-semibold text-3xl md:text-5xl text-(--primary-color) leading-tight mb-2">
                            Experience the Power of EZ Mobile
                        </h1>

                        <h3 className="text-xl text-(--secondary-color) font-bold mb-2">
                            Reliable service. Unlimited possibilities.
                        </h3>

                        <p className="text-lg mb-6">
                            EZ Mobile gives you the freedom to stay connected with dependable coverage, affordable plans, and seamless communication designed for your everyday lifestyle.
                        </p>

                        <div className="flex gap-4">
                            <Button to="/plan" text="Get Started" />
                        </div>
                    </div>

                    <div>
                        <ImageWithLoader
                            src="/assets/home-3.png"
                            alt="Home 3"
                            className="w-full max-w-md lg:max-w-full"
                        />
                    </div>

                </div>
            </section>

            <section className="px-6 md:px-16 py-6">
                <div className="grid lg:grid-cols-[40%_60%] gap-4 items-center max-w-6xl mx-auto">

                    <div>
                        <ImageWithLoader
                            src="/assets/home-4.png"
                            alt="Home 4"
                            className="w-full max-w-md lg:max-w-full"
                        />
                    </div>

                    <div>
                        <h1 className="font-semibold text-3xl md:text-5xl text-(--primary-color) leading-tight mb-2">
                            Stay Connected with EZ Mobile
                        </h1>

                        <h3 className="text-xl text-(--secondary-color) font-bold mb-2">
                            Fast service. Reliable coverage.
                        </h3>

                        <p className="text-lg mb-6">
                            EZ Mobile is built to keep you connected wherever life takes you. Enjoy dependable nationwide coverage, flexible plans, and seamless mobile service designed for your everyday needs.
                        </p>

                        <div className="flex gap-4">
                            <Button to="/plan" text="Explore Plans" />
                        </div>
                    </div>

                </div>
            </section>

            <Testimonials />
        </>

    );
}