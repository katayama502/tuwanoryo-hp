tailwind.config = {
    theme: {
        extend: {
            colors: {
                'tsuwano-main': '#2F5D50',    /* 深い緑（常盤色） */
                'tsuwano-light': '#E8F3EB',   /* 淡い緑（白緑） */
                'tsuwano-accent': '#C75C5C',  /* 落ち着いた朱色（弁柄色） */
                'tsuwano-gold': '#BFA46F',    /* 枯草色/ゴールド */
                'tsuwano-text': '#333333',    /* 墨色 */
                'paper': '#F9F8F6',           /* 和紙のような白 */
            },
            fontFamily: {
                'sans': ['"Zen Kaku Gothic New"', 'sans-serif'],
                'serif': ['"Shippori Mincho"', 'serif'],
            },
            animation: {
                'float': 'float 8s ease-in-out infinite',
                'marquee': 'marquee 40s linear infinite',
                'fade-in': 'fadeIn 1s ease-out forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        }
    }
}
