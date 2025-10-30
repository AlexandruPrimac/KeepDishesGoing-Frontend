import type {FieldErrors, UseFormRegister} from "react-hook-form";

interface CustomerInfo {
    customerName: string;
    address: string;
    phoneNumber: string;
    email: string;
}

interface CustomerInfoFormProps {
    register: UseFormRegister<CustomerInfo>;
    errors: FieldErrors<CustomerInfo>;
}

/**
 * Form for collecting customer delivery and contact information
 */
export default function CustomerInfoForm({ register, errors }: CustomerInfoFormProps) {
    return (
        <div className="bg-white shadow-sm rounded-lg p-6 mb-6 border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Your Information</h2>

            <div className="grid gap-4">
                <div>
                    <input
                        {...register("customerName", { required: "Full name is required" })}
                        type="text"
                        placeholder="Full Name"
                        className="w-full p-2 border border-gray-300 rounded-md"
                        aria-label="Full Name"
                    />
                    {errors.customerName && (
                        <p className="text-red-500 text-sm mt-1">{errors.customerName.message}</p>
                    )}
                </div>

                <div>
                    <input
                        {...register("address", { required: "Delivery address is required" })}
                        type="text"
                        placeholder="Delivery Address"
                        className="w-full p-2 border border-gray-300 rounded-md"
                        aria-label="Delivery Address"
                    />
                    {errors.address && (
                        <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
                    )}
                </div>

                <div>
                    <input
                        {...register("phoneNumber", {
                            required: "Phone number is required",
                            pattern: {
                                value: /^[0-9+\s()-]+$/,
                                message: "Invalid phone number format",
                            },
                        })}
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full p-2 border border-gray-300 rounded-md"
                        aria-label="Phone Number"
                    />
                    {errors.phoneNumber && (
                        <p className="text-red-500 text-sm mt-1">{errors.phoneNumber.message}</p>
                    )}
                </div>

                <div>
                    <input
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Invalid email address",
                            },
                        })}
                        type="email"
                        placeholder="Email Address"
                        className="w-full p-2 border border-gray-300 rounded-md"
                        aria-label="Email Address"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                </div>
            </div>
        </div>
    );
}