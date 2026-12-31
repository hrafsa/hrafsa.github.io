"use client";

import { motion, useReducedMotion } from "motion/react";

export function Desk() {
  const still = useReducedMotion();
  return (
    <motion.svg initial={{ y: 16, opacity: .76 }} animate={{ y: 0, opacity: 1 }} className="desk reveal" role="img" aria-label="hrafsa working at a laptop with a curious black cat and a cup of coffee" data-mascot="watch" viewBox="0 0 560 422" fill="#141414" strokeLinecap="round" strokeLinejoin="round">
      {/* The desk and curled sleeve */}
      <path d="M9 383Q245 380 550 383" stroke="#141414" strokeWidth="3.5"/>
      <path d="M81 376C64 355 87 284 125 252Q151 230 184 222L237 223Q311 232 344 330L358 381H99Z"/>
      <path d="M170 184Q193 222 164 232C177 261 231 278 251 241L231 227L232 199Z" fill="white" stroke="#141414" strokeWidth="4"/>
      <path d="M190 198L234 209L232 237Q207 230 190 198"/>
      <g fill="none" stroke="white" strokeWidth="2.4">
        <path d="M152 240C175 274 232 286 258 247M142 287Q137 318 129 333Q145 321 168 323M134 333Q170 317 209 337M194 329Q185 351 185 373"/>
        <path d="M106 286l-8 18m6-5-6 17m76 20-6 15m14-14-5 14"/>
      </g>
      {/* Portrait */}
      <g transform="rotate(9 213 142)">
        <path fill="white" stroke="#141414" strokeWidth="4.5" d="M152 110Q171 61 254 80Q316 82 302 167C299 195 282 227 264 234C248 243 191 223 168 193Q145 187 143 161Z"/>
        <path d="M151 199Q117 201 113 172C71 176 56 128 82 103C56 68 90 38 119 47C125 19 161 10 182 30C204-1 246 8 254 33C277 17 313 34 311 60C349 63 358 107 332 118Q341 119 352 108Q346 140 306 134Q298 105 265 93Q238 83 243 110C252 134 230 149 213 143Q228 136 223 122C194 166 165 139 168 127Q155 148 174 176Q158 173 154 155Z"/>
        <path d="M242 80C203 92 263 130 219 146Q248 128 230 106Z"/>
        <g fill="white">
          <path d="M92 88Q84 56 117 58Q96 66 92 88M134 111Q113 139 85 113Q115 130 134 111M175 48Q187 26 211 33Q188 34 175 48M207 20Q239 14 246 42Q233 23 207 20M136 77Q163 93 181 62Q171 99 136 77M192 114Q168 83 209 69Q180 87 192 114M264 51Q292 32 303 63Q288 42 264 51M304 75Q332 74 332 103Q325 81 304 75M113 150Q134 159 148 140Q140 163 113 150"/>
          <path d="M171 190C135 205 117 153 138 145Q155 137 160 161Z"/>
        </g>
        <g fill="none" stroke="#141414" strokeWidth="4">
          <path d="M138 165Q140 149 151 163Q143 169 153 177M163 149L190 153M255 161Q261 156 267 161M314 152L322 151"/>
          <circle cx="222" cy="161" r="33"/><ellipse cx="291" cy="158" rx="24" ry="31"/>
          <path d="M263 166Q284 186 257 191M223 204Q242 211 254 202"/>
          <path strokeWidth="3.4" d="M204 156Q219 147 235 152M276 153Q286 145 300 151"/>
        </g>
        <path d="M195 132Q194 119 227 120Q241 120 237 129Q208 128 195 132M271 128Q265 115 297 120L300 126Z"/>
        <ellipse cx="226" cy="159" rx="8" ry="10"/><ellipse cx="293" cy="157" rx="6" ry="9"/>
      </g>
      {/* Hand and keyboard */}
      <g fill="white" stroke="#141414" strokeWidth="3.6">
        <path d="M195 372Q193 354 203 340L232 344Q260 328 276 344L302 364L299 373Z"/>
        <path d="M236 349Q253 337 265 353L277 367M233 357Q248 349 259 366M218 365Q232 357 241 369" fill="none"/>
        <path d="M212 369H434L429 381H225Q215 381 212 369Z"/>
        <path d="M283 369L322 237Q324 231 332 231L502 230Q511 230 508 240L468 371Q466 380 457 381H282Z"/>
        <path d="M291 371L332 239H501M281 371H467" strokeWidth="2"/>
      </g>
      <path d="M385 299l-13 9 9 8m28-17 9 8-14 9m-3-23-13 29" fill="none" stroke="#141414" strokeWidth="4"/>
      {/* Coffee */}
      <g fill="white" stroke="#141414" strokeWidth="3.6">
        <path d="M48 338C8 319 15 376 51 366L48 357Q28 356 34 344L49 349Z"/>
        <path d="M41 326Q70 322 102 326L99 371Q96 388 51 380Q43 378 41 326Z"/>
        <path d="M43 328Q70 334 100 328M59 349q0 12 12 12t12-12" fill="none" strokeWidth="2.7"/>
      </g>
      <motion.path d="M59 312c-17-13 12-14-1-32m14 30c-7-9 9-11 3-21" fill="none" stroke="#141414" strokeWidth="2.6"
        animate={still ? undefined : { y: [0,-4,0] }} transition={{duration: 4, repeat: Infinity}}/>
      <g transform="translate(407 243) scale(.94)">
        <use href="#pose-watch"/>
        <g transform="translate(72 62) rotate(-7)">
          <motion.g animate={still ? undefined : { scaleY: [1,1,.06,1,1] }} transition={{duration: 5, times:[0,.67,.69,.71,1], repeat: Infinity}}>
            <use href="#hr-eyes"/>
          </motion.g>
        </g>
      </g>
      {/* Margin sketches */}
      <g fill="none" stroke="#141414" strokeWidth="3.7">
        <path d="M386 99l-18 11 16 14m39-25 17 14-21 11m-10-38-16 51"/>
        <path d="M53 197q0 19 16 21-15 2-19 19-1-17-14-21 14 0 17-19Z"/>
        <path d="M488 68l1 17m-9-9 18 1M355 179l-1 12m-6-6 12 1"/>
      </g>
      <g stroke="#1675eb" strokeWidth="4.5" fill="none">
        <path d="M42 133l-22-4m24-12L24 99m34 7-6-22M501 251l12-18m1 27 20-7"/>
        <motion.path whileHover={{rotate: 90}} d="M465 147q1 21 22 24-21 3-24 25-2-21-22-25 20-3 24-24Z" fill="#1675eb"/>
      </g>
    </motion.svg>
  );
}

export function Cat({ nap = false }: { nap?: boolean }) {
  const still = useReducedMotion();
  if (!nap) {
    return (
      <svg className="cat" viewBox="0 0 160 160" aria-hidden="true" data-mascot="curious" fill="#141414">
        <use href="#hr-curious-body"/>
        <g transform="translate(75 90) rotate(-24) translate(0 -24)">
          <use href="#hr-head"/>
          <motion.g animate={still ? undefined : { scaleY: [1, 1, .06, 1, 1] }}
            transition={{ duration: 4.6, times: [0, .68, .7, .72, 1], repeat: Infinity }}>
            <use href="#hr-curious-eyes"/>
          </motion.g>
        </g>
      </svg>
    );
  }
  return (
    <svg className="cat" viewBox="0 30 160 128" aria-hidden="true" data-mascot="nap">
      <ellipse fill="#e6e6e6" cx="80" cy="147" rx="76" ry="4"/>
      <motion.g style={{ originY: "100%" }}
        whileInView={still ? undefined : { scaleY: [1, 1.055, 1] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}>
        <use href="#hr-back"/>
      </motion.g>
      <use href="#hr-rest"/>
      <g stroke="#1675eb" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" fill="none">
        {["M31 61h8l-8 9h8", "M43 42h12L43 55h12"].map((d, i) => (
          <motion.path key={d} d={d}
            whileInView={still ? undefined : { y: [0, -5, 0], opacity: [1, .42, 1] }}
            transition={{ duration: 3.6, delay: i * .4, repeat: Infinity, ease: "easeInOut" }}/>
        ))}
      </g>
    </svg>
  );
}
