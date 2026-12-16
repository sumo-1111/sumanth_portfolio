import axios from "axios";
import { useState } from "react";
import { BiLoaderAlt } from "react-icons/bi";
import SectionWrapper from "./SectionWrapper";
import Image from "next/image";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.min.css';
import { about } from "@/types/main";

interface Props {
    aboutData?: about;
}

const Contact = ({ aboutData }: Props) => {
    const [values, setValues] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
            toast.warning("Please fill in all fields!");
            return false;
        }

        setLoading(true);

        try {
            const res = await axios.post("/api/mail", {
                name: values.name,
                email: values.email,
                message: values.message,
            });

            if (res.status === 200) {
                setValues({ name: "", email: "", message: "" });
                toast.success("Message sent successfully!");
            } else {
                toast.error("Failed to send message. Please try again.");
            }
        } catch (error) {
            toast.error("Failed to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        setValues((prevInput) => ({
            ...prevInput,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <SectionWrapper id="contact" className="mb-16 mx-4 lg:mx-0">
            <h2 className="text-center text-4xl">Contact Me</h2>
            <ToastContainer />

            <div className="w-full lg:w-5/6 2xl:w-3/4 mt-10 md:mt-16 mx-auto flex justify-between gap-6 rounded-xl">
                <Image unoptimized={true} quality={100} alt="contact" src="/contact.png" className="hidden md:block w-1/2 h-full object-cover" width={1000} height={1000} />
                <div className="flex-1">
                    <h3 className="text-2xl">Get in touch</h3>
                    <p className="text-gray-400 mb-3 text-sm md:text-base">
                        My inbox is always open! Whether you have a Data Engineering opportunity, project idea, or just want to say hello, feel free to reach out.
                    </p>

                    {aboutData && (
                        <div className="mb-4 text-sm text-gray-600 dark:text-gray-300 flex flex-col gap-1">
                            {aboutData.phone && (
                                <p>
                                    <span className="font-medium text-gray-800 dark:text-gray-100">Mobile:</span>{" "}
                                    <a href={`tel:${aboutData.phone.replace(/\s+/g, "")}`} className="hover:text-violet-600 transition-colors">
                                        {aboutData.phone}
                                    </a>
                                </p>
                            )}
                            {aboutData.email && (
                                <p>
                                    <span className="font-medium text-gray-800 dark:text-gray-100">Email:</span>{" "}
                                    <a href={`mailto:${aboutData.email}`} className="hover:text-violet-600 transition-colors">
                                        {aboutData.email}
                                    </a>
                                </p>
                            )}
                            {aboutData.location && (
                                <p>
                                    <span className="font-medium text-gray-800 dark:text-gray-100">Location:</span> {aboutData.location}
                                </p>
                            )}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl">
                        <input onChange={handleChange} required value={values.name} name="name" type="text" placeholder='Full Name *' className="outline-none bg-gray-100 dark:bg-grey-800 placeholder-gray-400 rounded-lg py-3 px-4" />
                        <input onChange={handleChange} required value={values.email} name="email" type="email" placeholder='Email *' className="outline-none bg-gray-100 dark:bg-grey-800 placeholder-gray-400 rounded-lg py-3 px-4" />
                        <textarea onChange={handleChange} required value={values.message} name="message" rows={4} placeholder='Message *' className="outline-none resize-none bg-gray-100 dark:bg-grey-800 placeholder-gray-400 rounded-lg py-3 px-4" />
                        <button disabled={loading} className="px-4 py-2 bg-violet-600 hover:bg-violet-700 transition-colors text-white rounded-lg disabled:cursor-not-allowed self-end">
                            {loading ? <span className="flex items-center gap-2">Sending <BiLoaderAlt className="animate-spin" /></span> : "Say Hello 👋"}
                        </button>
                    </form>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
