import React from 'react';

const Contact = () => {
    return (
        <div className="my-10 md:my-20 max-w-xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-center">
                Me <span className="text-orange-500">Contacter</span>
            </h2>
            <div className="card bg-base-100 shadow-xl p-6 md:p-8">
                <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                    <div>
                        <label className="label">
                            <span className="label-text font-semibold">Nom</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Votre nom"
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">
                            <span className="label-text font-semibold">Email</span>
                        </label>
                        <input
                            type="email"
                            placeholder="votre.email@exemple.com"
                            className="input input-bordered w-full"
                        />
                    </div>
                    <div>
                        <label className="label">
                            <span className="label-text font-semibold">Message</span>
                        </label>
                        <textarea
                            className="textarea textarea-bordered h-32 w-full"
                            placeholder="Votre message..."
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary rounded-full mt-4">
                        Envoyer
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;

