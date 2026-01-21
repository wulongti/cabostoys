import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { db } from '../firebase-config';
import { getDocs, collection, query, orderBy, where } from 'firebase/firestore';
import '../sass/footer.scss';
const siteConfig = require('../site-config.json');
const socialdata = require('../socials/socials.json');

const Footer = () => {
    const date = new Date();
    //for accessing the socials firebase
    const [socialList, setSocialList] = useState<any>([]);
    const socialCollectionRef = collection(db, "socials");

    
    const getSocialList = async () => {
        //read data and add it to list
        await getDocs(query(socialCollectionRef, where("footer","==",true), orderBy("name")))
            .then((QuerySnapshot)=> {
                const newData : any[] = QuerySnapshot.docs
                    .map((doc) => ({...doc.data(), id: doc.id,}));
                setSocialList(newData);
                // console.log(socialList);
            })
            .catch((err)=> {console.error(err)}
        );
    };
    
    useEffect(()=> {
        getSocialList();
    },[]);
    
    return (
        <footer className="footer">
            {(usePathname() != "/socials") && (
                <>
                <ul className="footer__social">
                    {socialList.map((social: { id: React.Key | any; name: string; type: string; data: any; qr: boolean; })=>(
                        <li key={social.id}>
                            <Link
                                className="footer__social_link"
                                href={`${socialdata[social.type].baseUrl}${social.data}`}
                                target="_blank">
                                <Image 
                                    className="footer__social_image"
                                    src={socialdata[social.type].thumb}
                                    alt={`${social.name} ${social.type} image`}
                                    width={50}
                                    height={50}
                                    priority 
                                />
                                <div className="footer__social_item_label">{social.name}</div>
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link className="footer__social_button" href="/socials">Links & QR Codes</Link>
                </>
            )}
            <div className="footer__credit">
                <div className="copyright">&copy; {date.getFullYear()} <a href={`mailto:${siteConfig.contactEmail}`} className="footer__link">{siteConfig.company}</a></div>
                <div className="tos"><a href="/tos">Terms of Service</a></div>
                <div className="sitedesign">Site design by <a href="https://xianb.dev" className="footer__link">XianB.dev</a></div>
                <Link className="version" href="/login" rel='nofollow'>v{siteConfig.version}</Link>
            </div>
        </footer>
    )
};

export default Footer;