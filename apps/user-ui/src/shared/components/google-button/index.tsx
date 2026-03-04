type GoogleIconProps = {
  size?: number;
};

export default function GoogleIcon({ size = 20 }: GoogleIconProps) {
  return (
    <div className=" w-full flex  justify-center">
      <div className="h-[46px] gap-3  flex items-center   border border-gray-300 px-4 py-2  rounded-md hover:bg-gray-100">
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#EA4335"
            d="M24 9.5c3.3 0 6.3 1.1 8.6 3.3l6.4-6.4C34.9 2.4 29.8 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.7 6C12.3 13.3 17.7 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.5 2.7-2.1 5-4.5 6.5l7 5.4c4.1-3.8 6.3-9.4 6.3-15.9z"
          />
          <path
            fill="#FBBC05"
            d="M10.4 28.7c-.6-1.8-.9-3.7-.9-5.7s.3-3.9.9-5.7l-7.7-6C.9 14.9 0 19.3 0 23s.9 8.1 2.7 11.7l7.7-6z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.5 0 12-2.1 16-5.7l-7-5.4c-2 1.3-4.6 2.1-9 2.1-6.3 0-11.7-3.8-13.6-9.8l-7.7 6C6.6 42.6 14.6 48 24 48z"
          />
        </svg>
        <span> Continue with Google</span>
      </div>
    </div>
  );
}
