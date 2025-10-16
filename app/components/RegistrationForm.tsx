'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registrationSchema, type RegistrationFormData } from '@/lib/validations/registration';
import { supabase } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: 'onBlur',
  });

  const collegeType = watch('college_type');
  const feeStatus = watch('fee_status');

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const { error } = await supabase
        .from('veritas_registrations')
        .insert([data] as any);

      if (error) {
        if (error.code === '23505') {
          setSubmitError('This email is already registered. Please use a different email.');
        } else {
          setSubmitError('Registration failed. Please try again.');
        }
        throw error;
      }

      setSubmitSuccess(true);
      reset();

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="w-full max-w-2xl mx-auto p-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-divine-gold-dark animate-fade-in">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle2 className="w-24 h-24 text-green-500 animate-float" />
          </div>
          <h2 className="text-4xl font-bold text-divine-gold-dark">
            Registration Successful!
          </h2>
          <p className="text-xl text-gray-700">
            Thank you for registering for Veritas. We look forward to seeing you at the event!
          </p>
          <p className="text-lg text-divine-blue-dark">
            You will receive a confirmation email shortly.
          </p>
          <Button
            onClick={() => setSubmitSuccess(false)}
            className="mt-6 bg-gradient-to-r from-divine-gold-dark to-divine-gold-light hover:from-divine-gold-dark hover:to-divine-gold text-white font-semibold px-8 py-6 text-lg"
          >
            Register Another Person
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-8 bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-divine-gold-dark/30 animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <Sparkles className="w-12 h-12 text-divine-gold-dark animate-glow" />
        </div>
        <h2 className="text-4xl font-bold text-divine-gold-dark mb-2">
          Veritas Registration
        </h2>
        <p className="text-divine-blue-dark text-lg">
          Jesus Youth Pala - Join us in faith and fellowship
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-gray-700 font-semibold">
            Full Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            {...register('name')}
            className="border-divine-blue-dark/30 focus:border-divine-gold-dark focus:ring-divine-gold-dark"
            placeholder="Enter your full name"
            aria-invalid={errors.name ? 'true' : 'false'}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <p id="name-error" className="text-red-500 text-sm" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-700 font-semibold">
            Email Address <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            className="border-divine-blue-dark/30 focus:border-divine-gold-dark focus:ring-divine-gold-dark"
            placeholder="your.email@example.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className="text-red-500 text-sm" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone_number" className="text-gray-700 font-semibold">
            Phone Number <span className="text-red-500">*</span>
          </Label>
          <Input
            id="phone_number"
            type="tel"
            {...register('phone_number')}
            className="border-divine-blue-dark/30 focus:border-divine-gold-dark focus:ring-divine-gold-dark"
            placeholder="9876543210"
            maxLength={10}
            aria-invalid={errors.phone_number ? 'true' : 'false'}
            aria-describedby={errors.phone_number ? 'phone-error' : undefined}
          />
          {errors.phone_number && (
            <p id="phone-error" className="text-red-500 text-sm" role="alert">
              {errors.phone_number.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="college" className="text-gray-700 font-semibold">
            College Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="college"
            {...register('college')}
            className="border-divine-blue-dark/30 focus:border-divine-gold-dark focus:ring-divine-gold-dark"
            placeholder="Enter your college name"
            aria-invalid={errors.college ? 'true' : 'false'}
            aria-describedby={errors.college ? 'college-error' : undefined}
          />
          {errors.college && (
            <p id="college-error" className="text-red-500 text-sm" role="alert">
              {errors.college.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="college_type" className="text-gray-700 font-semibold">
            Type of College <span className="text-red-500">*</span>
          </Label>
          <Select
            value={collegeType}
            onValueChange={(value) => setValue('college_type', value as any, { shouldValidate: true })}
          >
            <SelectTrigger
              id="college_type"
              className="border-divine-blue-dark/30 focus:border-divine-gold-dark focus:ring-divine-gold-dark"
              aria-invalid={errors.college_type ? 'true' : 'false'}
              aria-describedby={errors.college_type ? 'college-type-error' : undefined}
            >
              <SelectValue placeholder="Select college type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Engineering">Engineering</SelectItem>
              <SelectItem value="Arts & Science">Arts & Science</SelectItem>
              <SelectItem value="Medical">Medical</SelectItem>
              <SelectItem value="Commerce">Commerce</SelectItem>
              <SelectItem value="Law">Law</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
          {errors.college_type && (
            <p id="college-type-error" className="text-red-500 text-sm" role="alert">
              {errors.college_type.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="parish_name" className="text-gray-700 font-semibold">
            Parish Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="parish_name"
            {...register('parish_name')}
            className="border-divine-blue-dark/30 focus:border-divine-gold-dark focus:ring-divine-gold-dark"
            placeholder="Enter your parish name"
            aria-invalid={errors.parish_name ? 'true' : 'false'}
            aria-describedby={errors.parish_name ? 'parish-error' : undefined}
          />
          {errors.parish_name && (
            <p id="parish-error" className="text-red-500 text-sm" role="alert">
              {errors.parish_name.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="home" className="text-gray-700 font-semibold">
            Home Location <span className="text-red-500">*</span>
          </Label>
          <Input
            id="home"
            {...register('home')}
            className="border-divine-blue-dark/30 focus:border-divine-gold-dark focus:ring-divine-gold-dark"
            placeholder="Where do you live?"
            aria-invalid={errors.home ? 'true' : 'false'}
            aria-describedby={errors.home ? 'home-error' : undefined}
          />
          {errors.home && (
            <p id="home-error" className="text-red-500 text-sm" role="alert">
              {errors.home.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-gray-700 font-semibold">
            Fee Status <span className="text-red-500">*</span>
          </Label>
          <RadioGroup
            value={feeStatus}
            onValueChange={(value) => setValue('fee_status', value as any, { shouldValidate: true })}
            className="flex space-x-6"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value="Paid"
                id="paid"
                className="border-divine-blue text-divine-gold-dark"
              />
              <Label
                htmlFor="paid"
                className="text-gray-700 cursor-pointer font-normal"
              >
                Paid
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem
                value="Unpaid"
                id="unpaid"
                className="border-divine-blue text-divine-gold-dark"
              />
              <Label
                htmlFor="unpaid"
                className="text-gray-700 cursor-pointer font-normal"
              >
                Unpaid
              </Label>
            </div>
          </RadioGroup>
          {errors.fee_status && (
            <p className="text-red-500 text-sm" role="alert">
              {errors.fee_status.message}
            </p>
          )}
        </div>

        {submitError && (
          <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg" role="alert">
            <p className="font-semibold">Error</p>
            <p>{submitError}</p>
          </div>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-divine-gold-dark to-divine-gold-light hover:from-divine-gold-dark hover:to-divine-gold text-white font-semibold py-6 text-lg transition-all duration-300 transform hover:scale-105"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Registering...
            </>
          ) : (
            'Complete Registration'
          )}
        </Button>
      </form>
    </div>
  );
}
