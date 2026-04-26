bash
cat << 'EOF'
import "../styles/globals.css";
export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}
EOF
