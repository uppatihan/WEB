import { useState, useRef } from "react";
import { handleRegister } from "../handles/HandleRegister";
import AlertBox, { type AlertBoxHandle } from "../components/AlertBox";
import { useTranslation } from 'react-i18next';

const Register = () => {
    const { t } = useTranslation();
    const alertRef = useRef<AlertBoxHandle>(null);
    const [form, setForm] = useState({ name: "", email: "", password: "", confirm_password: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await handleRegister(form);

        alertRef.current?.addAlert({
            type: result.success,
            message: t(result.message)
        });
    };

    return (
        <>
            <AlertBox ref={alertRef} />
            <section className="bg-white dark:bg-gray-900">
                <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                    <div className="w-full bg-white rounded-lg shadow dark:border sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                                {t('sign.sign_up')}
                            </h1>

                            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                                {/* Name */}
                                <div>
                                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                        {t('name')}
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        placeholder="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                        {t('email')}
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        placeholder="name@company.com"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600"
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div>
                                    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                        {t('sign.password')}
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        id="password"
                                        placeholder="••••••••"
                                        value={form.password}
                                        onChange={handleChange}
                                        minLength={6}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600"
                                        required
                                        title="รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"
                                    />
                                </div>

                                {/* Confirm Password */}
                                <div>
                                    <label htmlFor="confirm_password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                        {t('sign.confirm_password')}
                                    </label>
                                    <input
                                        type="password"
                                        name="confirm_password"
                                        id="confirm_password"
                                        placeholder="••••••••"
                                        value={form.confirm_password}
                                        onChange={handleChange}
                                        minLength={6}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600"
                                        required
                                        title="รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"
                                    />
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="w-full text-white bg-cyan-600 hover:bg-cyan-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                                >
                                    {t('sign.sign_up')}
                                </button>

                                <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                    {t('sign.msg_sign_in')}{" "}
                                    <a href="/" className="font-medium text-cyan-600 hover:underline dark:text-cyan-500">
                                        {t('sign.sign_in')}
                                    </a>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Register;
