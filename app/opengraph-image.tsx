import { ImageResponse } from 'next/og';

export const alt =
  'Credit Card Generator — Free Luhn-valid test card numbers for Visa, Mastercard, JCB, American Express, UnionPay, Discover, and Diners Club.';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const INK = '#0a0b0d';
const BRAND = '#0052ff';
const MUTED = 'rgba(255,255,255,0.68)';
const HAIRLINE = 'rgba(255,255,255,0.14)';

const SCHEMES = [
  'Visa',
  'Mastercard',
  'JCB',
  'Amex',
  'UnionPay',
  'Discover',
  'Diners',
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: INK,
          display: 'flex',
          flexDirection: 'column',
          padding: '72px 80px',
          fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
          color: '#ffffff',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -220,
            right: -220,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: BRAND,
            opacity: 0.22,
            filter: 'blur(4px)',
            display: 'flex',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 3.5,
            textTransform: 'uppercase',
            color: BRAND,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 10,
              background: BRAND,
              display: 'flex',
            }}
          />
          Free Developer Tool
        </div>

        <div
          style={{
            marginTop: 36,
            display: 'flex',
            fontSize: 116,
            fontWeight: 600,
            lineHeight: 1.0,
            letterSpacing: -3,
          }}
        >
          Credit Card Generator
        </div>

        <div
          style={{
            marginTop: 28,
            display: 'flex',
            maxWidth: 900,
            fontSize: 30,
            lineHeight: 1.35,
            color: MUTED,
          }}
        >
          Luhn-valid test card numbers for seven major schemes — or from any
          custom BIN. Browser-only. No sign-up.
        </div>

        <div style={{ flex: 1, display: 'flex' }} />

        <div
          style={{
            paddingTop: 32,
            borderTop: `1px solid ${HAIRLINE}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {SCHEMES.map((s) => (
              <div
                key={s}
                style={{
                  display: 'flex',
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: `1px solid ${HAIRLINE}`,
                  fontSize: 22,
                  fontWeight: 500,
                  color: '#ffffff',
                }}
              >
                {s}
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 22,
              fontWeight: 600,
              color: MUTED,
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            }}
          >
            ccgen
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
