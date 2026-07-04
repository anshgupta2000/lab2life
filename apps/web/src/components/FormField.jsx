"use client";

import { useState } from "react";
import { Eye, EyeOff, AlertCircle, CheckCircle, Loader2 } from "lucide-react";

export function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  loading = false,
  error,
  success,
  helperText,
  className = "",
  inputClassName = "",
  children,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    setFocused(true);
  };

  const handleBlur = (e) => {
    setFocused(false);
    if (onBlur) onBlur(e);
  };

  const inputType = type === "password" && showPassword ? "text" : type;
  
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {loading ? (
          <div className="w-full h-12 bg-gray-200 animate-pulse rounded-xl"></div>
        ) : (
          <>
            <input
              type={inputType}
              name={name}
              value={value}
              onChange={onChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              placeholder={placeholder}
              required={required}
              disabled={disabled}
              className={`
                w-full px-4 py-3 bg-white/60 backdrop-blur-sm border rounded-xl
                focus:ring-2 focus:border-transparent outline-none transition-all
                text-gray-900 placeholder-gray-500
                ${error 
                  ? 'border-red-300 focus:ring-red-500' 
                  : success 
                    ? 'border-green-300 focus:ring-green-500'
                    : focused
                      ? 'border-purple-300 focus:ring-purple-500'
                      : 'border-purple-200/50 focus:ring-purple-500'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                ${inputClassName}
              `}
              {...props}
            />

            {/* Password Toggle */}
            {type === "password" && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            )}

            {/* Status Icons */}
            {!loading && (error || success) && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                {error && <AlertCircle className="h-5 w-5 text-red-500" />}
                {success && <CheckCircle className="h-5 w-5 text-green-500" />}
              </div>
            )}
          </>
        )}
      </div>

      {/* Helper Text / Error / Success Messages */}
      {(error || success || helperText) && !loading && (
        <div className="text-sm">
          {error && (
            <p className="text-red-600 flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              {error}
            </p>
          )}
          {success && !error && (
            <p className="text-green-600 flex items-center gap-1">
              <CheckCircle className="h-4 w-4" />
              {success}
            </p>
          )}
          {helperText && !error && !success && (
            <p className="text-gray-600">{helperText}</p>
          )}
        </div>
      )}

      {children}
    </div>
  );
}

export function FormTextArea({
  label,
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  required = false,
  disabled = false,
  loading = false,
  error,
  success,
  helperText,
  rows = 3,
  className = "",
  textareaClassName = "",
  ...props
}) {
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    setFocused(true);
  };

  const handleBlur = (e) => {
    setFocused(false);
    if (onBlur) onBlur(e);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {loading ? (
          <div className="w-full h-24 bg-gray-200 animate-pulse rounded-xl"></div>
        ) : (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            rows={rows}
            className={`
              w-full px-4 py-3 bg-white/60 backdrop-blur-sm border rounded-xl
              focus:ring-2 focus:border-transparent outline-none transition-all
              text-gray-900 placeholder-gray-500 resize-none
              ${error 
                ? 'border-red-300 focus:ring-red-500' 
                : success 
                  ? 'border-green-300 focus:ring-green-500'
                  : focused
                    ? 'border-purple-300 focus:ring-purple-500'
                    : 'border-purple-200/50 focus:ring-purple-500'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              ${textareaClassName}
            `}
            {...props}
          />
        )}
        
        {/* Status Icons */}
        {!loading && (error || success) && (
          <div className="absolute right-3 top-3">
            {error && <AlertCircle className="h-5 w-5 text-red-500" />}
            {success && <CheckCircle className="h-5 w-5 text-green-500" />}
          </div>
        )}
      </div>

      {/* Helper Text / Error / Success Messages */}
      {(error || success || helperText) && !loading && (
        <div className="text-sm">
          {error && (
            <p className="text-red-600 flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              {error}
            </p>
          )}
          {success && !error && (
            <p className="text-green-600 flex items-center gap-1">
              <CheckCircle className="h-4 w-4" />
              {success}
            </p>
          )}
          {helperText && !error && !success && (
            <p className="text-gray-600">{helperText}</p>
          )}
        </div>
      )}
    </div>
  );
}

export function FormSelect({
  label,
  name,
  value,
  onChange,
  options = [],
  placeholder,
  required = false,
  disabled = false,
  loading = false,
  error,
  success,
  helperText,
  className = "",
  selectClassName = "",
  ...props
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {loading ? (
          <div className="w-full h-12 bg-gray-200 animate-pulse rounded-xl"></div>
        ) : (
          <select
            name={name}
            value={value}
            onChange={onChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            required={required}
            disabled={disabled}
            className={`
              w-full px-4 py-3 bg-white/60 backdrop-blur-sm border rounded-xl
              focus:ring-2 focus:border-transparent outline-none transition-all
              text-gray-900
              ${error 
                ? 'border-red-300 focus:ring-red-500' 
                : success 
                  ? 'border-green-300 focus:ring-green-500'
                  : focused
                    ? 'border-purple-300 focus:ring-purple-500'
                    : 'border-purple-200/50 focus:ring-purple-500'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
              ${selectClassName}
            `}
            {...props}
          >
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}

        {/* Status Icons */}
        {!loading && (error || success) && (
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
            {error && <AlertCircle className="h-5 w-5 text-red-500" />}
            {success && <CheckCircle className="h-5 w-5 text-green-500" />}
          </div>
        )}
      </div>

      {/* Helper Text / Error / Success Messages */}
      {(error || success || helperText) && !loading && (
        <div className="text-sm">
          {error && (
            <p className="text-red-600 flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              {error}
            </p>
          )}
          {success && !error && (
            <p className="text-green-600 flex items-center gap-1">
              <CheckCircle className="h-4 w-4" />
              {success}
            </p>
          )}
          {helperText && !error && !success && (
            <p className="text-gray-600">{helperText}</p>
          )}
        </div>
      )}
    </div>
  );
}

export function FormSkeleton({ fields = 3 }) {
  return (
    <div className="space-y-6">
      {Array.from({ length: fields }).map((_, index) => (
        <div key={index} className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
          <div className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
        </div>
      ))}
      <div className="h-12 bg-gray-200 rounded-full animate-pulse"></div>
    </div>
  );
}