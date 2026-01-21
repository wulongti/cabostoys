"use client"
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../components/loading';
import './tos.scss';
const siteConfig = require('../site-config.json');
const tos = siteConfig.tos;

export default function TOS() {
    const [loading, setLoading] = useState<boolean>(false);

    return (
        <>
            <Header/>
                <main className="main main--tos">
                    <h2 className="heading">Terms of Service and Policies</h2>
                    {tos.products &&
                        <>
                            <h3 className="subheading">Products</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.products}} />
                        </>
                    }
                    {tos.currency &&
                        <>
                            <h3 className="subheading">Purchase Currency</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.currency}} />
                        </>
                    }
                    {tos.contact &&
                        <>
                            <h3 className="subheading">Customer Service Contact Information</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.contact}} />
                        </>
                    }
                    {tos.fulfillment &&
                        <>
                            <h3 className="subheading">Order Fulfillment Policy</h3>
                            {tos.fulfillment.text &&
                                <p dangerouslySetInnerHTML={{__html:tos.fulfillment.text}} />
                            }
                            {(tos.fulfillment.refund || tos.fulfillment.shipping || tos.fulfillment.return || tos.fulfillment.cancellation) &&
                                <ul>
                                {tos.fulfillment.refund &&
                                    <li dangerouslySetInnerHTML={{__html:tos.fulfillment.refund}} />
                                }
                                {tos.fulfillment.shipping &&
                                    <li dangerouslySetInnerHTML={{__html:tos.fulfillment.shipping}} />
                                }
                                {tos.fulfillment.return &&
                                    <li dangerouslySetInnerHTML={{__html:tos.fulfillment.return}} />
                                }
                                {tos.fulfillment.cancellation &&
                                    <li dangerouslySetInnerHTML={{__html:tos.fulfillment.cancellation}} />
                                }
                                </ul>
                            }
                        </>
                    }
                    {tos.restrictions &&
                        <>
                            <h3 className="subheading">Legal or Export Restrictions</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.restrictions}} />
                        </>
                    }
                    {tos.privacy &&
                        <>
                            <h3 className="subheading">Privacy Policy</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.privacy}} />
                        </>
                    }
                    {tos.address &&
                        <>
                            <h3 className="subheading">Business Address</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.address}} />
                        </>
                    }
                    {tos.promotions &&
                        <>
                            <h3 className="subheading">Promotional Terms</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.promotions}} />
                        </>
                    }
                    {tos.security &&
                        <>
                            <h3 className="subheading">Website Security and Customer Payment Information</h3>
                            <p dangerouslySetInnerHTML={{__html:tos.security}} />
                        </>
                    }
                    {tos.cards &&
                        <>
                            <h3 className="subheading">Accepted Credit Cards</h3>
                            {tos.cards.text &&
                                <p dangerouslySetInnerHTML={{__html:tos.cards.text}} />
                            }
                        </>
                    }
                </main>
            <Footer/>
            <Loading loading={loading} />
        </>
    )
};