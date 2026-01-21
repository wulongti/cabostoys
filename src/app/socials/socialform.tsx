import React from "react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
const socialTypes = require('./socials.json');

const SocialForm = (
    {
        socialID,
        setSocialID,
        socialData,
        setSocialData,
        socialFooter,
        setSocialFooter,
        socialName,
        setSocialName,
        socialQr,
        setSocialQr,
        socialType,
        setSocialType,
        addSocial,
        cancelSocial,
    }:{
        socialID:any,
        setSocialID:any,
        socialData:string|undefined,
        setSocialData:any,
        socialFooter:boolean,
        setSocialFooter:any,
        socialName:string|undefined,
        setSocialName:any,
        socialQr:boolean,
        setSocialQr:any,
        socialType:any,
        setSocialType:any,
        addSocial:any,
        cancelSocial:any,
    }) => {

    return (
    <form onSubmit={(event)=>event.preventDefault()} className="social__form" id="socialForm">
        <div className="social__form_section social__form_section--type">
            <label htmlFor="type" className="social__form_label">Social Platform:
                <select name="type" id="type" value={socialType} onChange={e => {setSocialType(e.target.value); setSocialName(e.target.value)}}>
                    <option value="select">Select</option>
                {Object.keys(socialTypes).map((social:string, i:number) => {
                    if (social != 'site') return(
                        <option key={i} value={social}>{social}</option>
                    )
                })}
                </select>
            </label>
        </div>
        {socialType !== 'select' && (
            <div className="social__form_section social__form_section--inputs">
                <h3 className="social__form_type">{socialType}</h3>
                <div className="social__button">
                    <Image
                        src={socialTypes[socialType].thumb}
                        alt="Sample thumbnail for social link"
                        className="social__image"
                        width={75}
                        height={75} />
                    <div className="social__item_label">{socialName?socialName:socialType}</div>
                </div>
                <label htmlFor="account" className="social__form_label social__form_label--account"><strong>Account:</strong>
                    <div className="social__form_inputbox">
                        {socialTypes[socialType].baseUrl}<input type="text" name="account" id="account" className="social__form_input" placeholder='AccountName' value={socialData} onChange={e => setSocialData(e.target.value)} />
                    </div>
                    
                </label>
                <label htmlFor="name" className="social__form_label social__form_label--name"><strong>Button Label:</strong>
                    <input type="text" name="name" id="name" className="social__form_input" placeholder='Display label under button link' value={socialName?socialName:socialType} onChange={e => setSocialName(e.target.value)} />
                </label>
                <label id="footer_label" htmlFor="footer" className="social__form_label social__form_label--check social__form_label--footer">
                    <input type="checkbox" name="footer" id="footer" className="social__form_checkbox" checked={socialFooter} onChange={e => setSocialFooter(e.target.checked)} />
                    <div className="social__form_toggle">
                        <span className="material-symbols-outlined unchecked">check_box_outline_blank</span>
                        <span className="material-symbols-outlined checked">select_check_box</span>
                    </div>
                    Include social link in footer
                </label>
                <label id="qr_label" htmlFor="qr" className="social__form_label social__form_label--check social__form_label--qr">
                    <input type="checkbox" name="qr" id="qr" className="social__form_checkbox" checked={socialQr} onChange={e => setSocialQr(e.target.checked)} />
                    <div className="social__form_toggle">
                        <span className="material-symbols-outlined unchecked">check_box_outline_blank</span>
                        <span className="material-symbols-outlined checked">select_check_box</span>
                    </div>
                    Display QR code
                </label>
            </div>
        )}
        <div className="social__form_section social__form_section--buttons">
            <button className="social__form_button social__form_button--cancel" onClick={()=>{cancelSocial()}}>Cancel</button>
            <button className="social__form_button social__form_button--submit" disabled={!socialData} onClick={()=>{addSocial(socialID)}}>{socialID?'Update':'Add'} Social</button>
        </div>
    </form>
    );
};

export default SocialForm;