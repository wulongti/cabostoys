import React from "react";
import Image from "next/image";
import Link from "next/link";
import { QRCode } from 'react-qrcode-logo';
const socialdata = require('./socials.json');
const siteConfig = require('../site-config.json');


const SocialItem = (
    {
        socialID,
        name,
        type,
        data,
        footer,
        qr,
        isAdmin,
        editSocial,
        deleteSocial
    }:{
        socialID:string,
        name:string,
        type:string,
        data:any,
        footer:boolean,
        qr:boolean,
        isAdmin:any,
        editSocial:any,
        deleteSocial:any
    }) => {
    const toggleQR = (id:string) => {
        document.getElementById(`qr-${id}`)?.classList.toggle("social__qr--show");
    }
    if (type == 'vcard'){
        //we need to massage the data a bit
        const vdata = JSON.parse(data);
        data = `BEGIN:VCARD
VERSION:4.0
FN: ${vdata.fname} ${vdata.lname}
N:${vdata.lname};${vdata.fname};;;`;
        data += (vdata.gender)? `GENDER: ${vdata.gender}` : '';
        data += `ORG: ${siteConfig.company}
URL: ${siteConfig.url}
EMAIL: ${siteConfig.contactEmail}`;
        data += (vdata.phone)? `TEL;TYPE=cell:${vdata.phone}` : '';
        data += (vdata.address && vdata.city && vdata.state && vdata.zip)? `ADR: ${vdata.address}, ${vdata.city} ${vdata.state} ${vdata.zip}` : '';
        data += (vdata.categories)? `CATEGORIES: ${vdata.categories}` : '';
        data += (vdata.includelogo)? `LOGO: LOGO;PNG:http://cabostoys.com/favicon/favicon.png` : '';
        data += `NOTE: ${siteConfig.tagline}
SOURCE: https://cabostoys.com/socials/vcard.vcf
END:VCARD`;
    }

    return (
<div className="social__item" id={`social-${socialID}`}>
    {isAdmin && type != 'site' && type != 'vcard' &&
        <div className="social__item_controls">
            <button className="social__item_controls-button social__item_controls-button--delete" title='Delete Social link' onClick={()=>{deleteSocial(socialID, name)}}>
                <span className="material-symbols-outlined">delete</span>
            </button>
            <button className="social__item_controls-button social__item_controls-button--edit" title='Edit Social link' onClick={()=>{editSocial(socialID, {name,type,data,footer,qr})}}>
                <span className="material-symbols-outlined">edit</span>
            </button>
        </div>
    }
    {!qr && (
        <Link
            className="social__button"
            href={`${socialdata[type].baseUrl}${data}`}
            target="_blank">
            <Image 
                className="social__image"
                src={socialdata[type].thumb}
                alt={`${name} ${type} image`}
                width={75}
                height={75}
                priority 
            />
            <div className="social__item_label">{name}</div>
        </Link>
    )}
    {qr && (
        <>
        <button className="social__button" onClick={()=>{toggleQR(socialID)}}>
            <Image 
                className="social__image"
                src={socialdata[type].thumb}
                alt={`${name} ${type} image`}
                width={75}
                height={75}
                priority 
            />
            <div className="social__item_label">{name}</div>
        </button>
        <div className="social__qr" id={`qr-${socialID}`}>
            <QRCode
                value={`${socialdata[type].baseUrl}${data}`}
                size={300}
                quietZone={20}
                bgColor={socialdata[type].qrbg}
                fgColor={socialdata[type].qrfg}
                eyeColor={socialdata[type].qreye}
                logoImage={socialdata[type].thumb}
                logoPadding={5}
                logoPaddingStyle="circle"
                removeQrCodeBehindLogo={true}
                qrStyle="fluid"
                eyeRadius={7}
                id={`QRcode-${socialID}`}
            />
            {type != 'vcard' && (
                <Link className="social__qr_link" href={`${socialdata[type].baseUrl}${data}`} target="_blank">
                    <span className="material-symbols-outlined">link</span>
                    <span className="social__qr_link_text">{`${name==type? type : name+' '+type} link`}</span>
                </Link>
            )}
            <button className="closer" onClick={()=>{toggleQR(socialID)}}>
                <span className="material-symbols-outlined">cancel</span>
            </button>
        </div>
        </>
    )}
</div>
    )
}

export default SocialItem;