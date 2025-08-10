import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Paper,
  AppBar,
  Toolbar,
  Stack,
  useMediaQuery,
  useTheme,
  Fade,
  Slide,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  RadioGroup,
  FormControlLabel,
  Radio,
  Divider,
  Card,
  CardContent,
  IconButton
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Youtube, 
  MessageCircle, 
  Mail,
  Phone,
  MapPin,
  Clock,
  ExternalLink
} from 'lucide-react';
import Navbar from '../../components/Navbar.jsx';

const StyledSelect = styled(Select)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    backgroundColor: '#fafafa',
    border: '2px solid #e0e0e0',
    transition: 'all 0.3s ease',
    '& fieldset': {
      border: 'none',
    },
    '&:hover': {
      backgroundColor: '#f5f5f5',
      borderColor: '#1976d2',
      boxShadow: '0 4px 12px rgba(25, 118, 210, 0.15)',
    },
    '&.Mui-focused': {
      backgroundColor: 'white',
      borderColor: '#1976d2',
      boxShadow: '0 4px 16px rgba(25, 118, 210, 0.2)',
    },
  },
  '& .MuiSelect-select': {
    padding: '14px 16px',
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
    backgroundColor: '#fafafa',
    border: '2px solid #e0e0e0',
    transition: 'all 0.3s ease',
    '& fieldset': {
      border: 'none',
    },
    '&:hover': {
      backgroundColor: '#f5f5f5',
      borderColor: '#1976d2',
      boxShadow: '0 4px 12px rgba(25, 118, 210, 0.15)',
    },
    '&.Mui-focused': {
      backgroundColor: 'white',
      borderColor: '#1976d2',
      boxShadow: '0 4px 16px rgba(25, 118, 210, 0.2)',
    },
  },
  '& .MuiOutlinedInput-input': {
    padding: '14px 16px',
  },
}));

const SocialMediaButton = styled(IconButton)(({ theme, bgcolor }) => ({
  width: '50px',
  height: '50px',
  backgroundColor: bgcolor || '#f5f5f5',
  color: 'white',
  borderRadius: '12px',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: `0 8px 25px ${bgcolor}40`,
  },
}));

const ContactUsPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const [serviceType, setServiceType] = useState('');
  const [gender, setGender] = useState('male');
  const [selectedCountry, setSelectedCountry] = useState('juba');
  const [destinationCountry, setDestinationCountry] = useState('');
  const [destinationState, setDestinationState] = useState('');
  const [nationality, setNationality] = useState('');
  const [visaType, setVisaType] = useState('');
  const [visaCountry, setVisaCountry] = useState('');
  
  // Flight reservation states
  const [departureCity, setDepartureCity] = useState('');
  const [arrivalCity, setArrivalCity] = useState('');
  const [flightDepartureDate, setFlightDepartureDate] = useState('');
  const [flightReturnDate, setFlightReturnDate] = useState('');
  const [tripType, setTripType] = useState('round-trip');
  const [flightClass, setFlightClass] = useState('economy');
  const [numberOfPassengers, setNumberOfPassengers] = useState('');
  const [preferredAirline, setPreferredAirline] = useState('');
  
  // Hotel reservation states
  const [hotelDestinationCity, setHotelDestinationCity] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState('');
  const [numberOfRooms, setNumberOfRooms] = useState('');
  const [roomType, setRoomType] = useState('');
  const [hotelBudget, setHotelBudget] = useState('');

  // Office locations data
  const officeLocations = {
    juba: {
      name: 'Juba, Republic of South Sudan',
      company: 'Holiday Dreamz Travel Management Co. Ltd',
      phone: '+211 911544294',
      email: 'reservation.juba@holidaydreamz.net',
      address: 'Opp. Zain Building, Airport Ministry Road, Juba, Republic of South Sudan'
    },
    nairobi: {
      name: 'Nairobi-Kenya',
      company: 'Fly Holiday Dreamz Travel Mgt. Ltd.',
      phone: '+254 742449110',
      email: 'reservation.nbo@holidaydreamz.net',
      address: 'No 6, Ground Floor, Park Suit\'s, Parkland Road, Nairobi, Kenya'
    },
    khartoum: {
      name: 'Khartoum- Sudan',
      company: 'Holiday Dreamz Travel Management Co. Ltd',
      phone: '+249 927992295',
      email: 'reservation.krt@holidaydreamz.net',
      address: 'Shop No 2, Bldg No 2, Block 2cg, Sylaphos Building, Jamuhiriya Street, Khartoum East, Sudan'
    },
    ajmer: {
      name: 'Ajmer- India',
      company: 'Fly Holiday Dreamz Travel Management Pvt. Ltd',
      phone: '+91 7300078037',
      email: 'reservation.ajm@holidaydreamz.net',
      address: '1 ch-19 Janta Colony, Vaishali Nagar Ajmer, Rajasthan, India, 305004'
    },
    kampala: {
      name: 'Kampala, Uganda',
      company: 'Holiday Dreamz Travel Management Co. Ltd',
      phone: '+256 707009367, +254 707009366',
      email: 'reservation.kla@holidaydreamz.net',
      address: 'UG 07,Plot 18, Nalukwago Complex, George Street, Kampala, Uganda'
    }
  };

  // Social media links
  const socialMediaLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      color: '#1877F2',
      url: 'https://facebook.com/holidaydreamztravel',
      username: '@holidaydreamztravel'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      color: '#E4405F',
      url: 'https://instagram.com/holidaydreamztravel',
      username: '@holidaydreamztravel'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      color: '#1DA1F2',
      url: 'https://twitter.com/holidaydreamz',
      username: '@holidaydreamz'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: '#0A66C2',
      url: 'https://linkedin.com/company/holiday-dreamz-travel',
      username: 'Holiday Dreamz Travel'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      color: '#FF0000',
      url: 'https://youtube.com/@holidaydreamztravel',
      username: 'Holiday Dreamz Travel'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: '#25D366',
      url: 'https://wa.me/211911544294',
      username: '+211 911544294'
    }
  ];

  // Countries and States data
  const countriesAndStates = {
    'United States': [
      'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
      'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky',
      'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
      'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
      'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
      'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
      'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
    ],
    'Canada': [
      'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador',
      'Northwest Territories', 'Nova Scotia', 'Nunavut', 'Ontario', 'Prince Edward Island',
      'Quebec', 'Saskatchewan', 'Yukon'
    ],
    'Australia': [
      'Australian Capital Territory', 'New South Wales', 'Northern Territory', 'Queensland',
      'South Australia', 'Tasmania', 'Victoria', 'Western Australia'
    ],
    'United Kingdom': [
      'England', 'Scotland', 'Wales', 'Northern Ireland'
    ],
    'India': [
      'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
      'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
      'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
      'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
      'Uttarakhand', 'West Bengal'
    ],
    'Germany': [
      'Baden-Württemberg', 'Bavaria', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg', 'Hesse',
      'Lower Saxony', 'Mecklenburg-Vorpommern', 'North Rhine-Westphalia', 'Rhineland-Palatinate',
      'Saarland', 'Saxony', 'Saxony-Anhalt', 'Schleswig-Holstein', 'Thuringia'
    ],
    'Other Countries': ['France', 'Italy', 'Spain', 'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Japan', 'South Korea', 'Singapore', 'Malaysia', 'Thailand', 'China', 'Brazil', 'Mexico']
  };

  // Popular cities for flights
  const popularCities = [
    'New York', 'Los Angeles', 'London', 'Paris', 'Tokyo', 'Dubai', 'Istanbul', 'Singapore',
    'Hong Kong', 'Bangkok', 'Mumbai', 'Delhi', 'Cairo', 'Nairobi', 'Johannesburg', 'Lagos',
    'Sydney', 'Melbourne', 'Toronto', 'Vancouver', 'Berlin', 'Rome', 'Madrid', 'Amsterdam',
    'Zurich', 'Vienna', 'Brussels', 'Stockholm', 'Oslo', 'Copenhagen', 'Helsinki', 'Warsaw',
    'Prague', 'Budapest', 'Athens', 'Lisbon', 'Barcelona', 'Milan', 'Frankfurt', 'Munich'
  ];

  // Popular airlines
  const popularAirlines = [
    'Emirates', 'Qatar Airways', 'Singapore Airlines', 'Lufthansa', 'British Airways',
    'Air France', 'KLM', 'Turkish Airlines', 'Etihad Airways', 'Swiss International',
    'Delta Air Lines', 'United Airlines', 'American Airlines', 'Virgin Atlantic',
    'Ethiopian Airlines', 'Kenya Airways', 'South African Airways', 'Egypt Air'
  ];

  const navItems = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'BLOG', path: '/blog' },
    { name: 'CONTACT US', path: '/contact' }
  ];

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        backgroundColor: 'white',
        minHeight: '100vh'
      }}
    >
      {/* Hero Section with Background Image */}
      <Box 
        sx={{ 
          position: 'relative',
          width: '100%',
          minHeight: '100vh',
          backgroundImage: 'url(https://images.pexels.com/photos/378570/pexels-photo-378570.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            zIndex: 1,
          }
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 2, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Navigation Bar */}
          <Navbar />

          {/* Main Content */}
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', py: 8 }}>
            <Container maxWidth="lg">
              <Box sx={{ textAlign: 'center', px: { xs: 2, sm: 4 } }}>
                {/* Main Heading - Reduced Size */}
                <Typography
                  variant="h1"
                  sx={{
                    fontFamily: 'Poppins, Roboto, Arial, sans-serif',
                    fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem', lg: '4rem' },
                    fontWeight: 700,
                    mb: 4,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    lineHeight: 1.2,
                    color: 'white',
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  CONTACT US
                </Typography>

                {/* Description */}
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: 'Poppins, Roboto, Arial, sans-serif',
                    fontSize: { xs: '1rem', sm: '1.125rem', md: '1.25rem' },
                    fontWeight: 300,
                    lineHeight: 1.6,
                    mb: 6,
                    maxWidth: 700,
                    mx: 'auto',
                    color: 'white',
                    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  Have questions? Ready to book your trip? Our travel experts are here to help you every step of the way. Whether you need flight options, visa help, or a full vacation plan—we're just a message away.
                </Typography>
              </Box>
            </Container>
          </Box>
        </Box>
      </Box>

      {/* Contact Information Section */}
      <Box sx={{ bgcolor: '#f8f9fa', py: 8 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            {/* Contact Form */}
            <Grid item xs={12} md={7}>
              <Paper
                sx={{
                  p: { xs: 3, sm: 4, md: 5 },
                  bgcolor: 'white',
                  borderRadius: 3,
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  border: '1px solid #e0e0e0',
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: 'Inter, Poppins, Roboto, Arial, sans-serif',
                    color: 'black',
                    mb: 4,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: { xs: '1.3rem', sm: '1.5rem' },
                    textAlign: 'center',
                  }}
                >
                  Get In Touch With Us
                </Typography>
                
                <Box component="form" sx={{ mt: 4 }}>
                  {/* Personal Information Section */}
                  <Card sx={{ mb: 4, boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: 'Inter, Poppins, Roboto, Arial, sans-serif',
                          color: '#333',
                          mb: 3,
                          fontWeight: 600,
                          fontSize: '1.1rem',
                          borderBottom: '2px solid #1976d2',
                          paddingBottom: 1,
                          display: 'inline-block'
                        }}
                      >
                        Personal Information
                      </Typography>
                      
                      <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            sx={{
                              fontFamily: 'Inter, Poppins, Roboto, Arial, sans-serif',
                              color: '#666666',
                              mb: 1,
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                            }}
                          >
                            Full Name *
                          </Typography>
                          <StyledTextField
                            fullWidth
                            placeholder="Enter your full name"
                            variant="outlined"
                          />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Typography
                            sx={{
                              fontFamily: 'Inter, Poppins, Roboto, Arial, sans-serif',
                              color: '#666666',
                              mb: 1,
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                            }}
                          >
                            Email Address *
                          </Typography>
                          <StyledTextField
                            fullWidth
                            placeholder="Enter your email address"
                            variant="outlined"
                            type="email"
                          />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Typography
                            sx={{
                              color: '#666666',
                              mb: 1,
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                            }}
                          >
                            Phone Number *
                          </Typography>
                          <StyledTextField
                            fullWidth
                            placeholder="Enter your phone number"
                            variant="outlined"
                          />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Typography
                            sx={{
                              color: '#666666',
                              mb: 1,
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                            }}
                          >
                            Nationality *
                          </Typography>
                          <FormControl fullWidth>
                            <StyledSelect
                              value={nationality}
                              onChange={(e) => setNationality(e.target.value)}
                              displayEmpty
                              MenuProps={{
                                PaperProps: {
                                  sx: {
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                    borderRadius: '12px',
                                    border: '1px solid #e0e0e0',
                                    mt: 1,
                                  },
                                },
                              }}
                            >
                              <MenuItem value="">
                                <em style={{ color: '#999' }}>Select your nationality</em>
                              </MenuItem>
                              {Object.keys(countriesAndStates).map((country) => (
                                <MenuItem 
                                  key={country} 
                                  value={country}
                                  sx={{
                                    '&:hover': {
                                      backgroundColor: '#f0f7ff',
                                    }
                                  }}
                                >
                                  {country}
                                </MenuItem>
                              ))}
                            </StyledSelect>
                          </FormControl>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>

                  {/* Service Information Section */}
                  <Card sx={{ mb: 4, boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          color: '#333',
                          mb: 3,
                          fontWeight: 600,
                          fontSize: '1.1rem',
                          borderBottom: '2px solid #1976d2',
                          paddingBottom: 1,
                          display: 'inline-block'
                        }}
                      >
                        Service Information
                      </Typography>
                      
                      <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                          <Typography
                            sx={{
                              color: '#666666',
                              mb: 1,
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                            }}
                          >
                            Service Type *
                          </Typography>
                          <FormControl fullWidth>
                            <StyledSelect
                              value={serviceType}
                              onChange={(e) => setServiceType(e.target.value)}
                              displayEmpty
                              MenuProps={{
                                PaperProps: {
                                  sx: {
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                    borderRadius: '12px',
                                    border: '1px solid #e0e0e0',
                                    mt: 1,
                                  },
                                },
                              }}
                            >
                              <MenuItem value="">
                                <em style={{ color: '#999' }}>What service do you need?</em>
                              </MenuItem>
                              <MenuItem value="tours" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                🌍 Tours and Packages
                              </MenuItem>
                              <MenuItem value="visa" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                📋 Visa Assistance
                              </MenuItem>
                              <MenuItem value="flights" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                ✈️ Flight Bookings
                              </MenuItem>
                              <MenuItem value="hotels" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                🏨 Hotel Reservations
                              </MenuItem>
                            </StyledSelect>
                          </FormControl>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <Typography
                            sx={{
                              color: '#666666',
                              mb: 1,
                              fontSize: '0.9rem',
                              fontWeight: 600,
                              textTransform: 'uppercase',
                            }}
                          >
                            Destination Country
                          </Typography>
                          <FormControl fullWidth>
                            <StyledSelect
                              value={destinationCountry}
                              onChange={(e) => {
                                setDestinationCountry(e.target.value);
                                setDestinationState('');
                              }}
                              displayEmpty
                              MenuProps={{
                                PaperProps: {
                                  sx: {
                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                    borderRadius: '12px',
                                    border: '1px solid #e0e0e0',
                                    mt: 1,
                                    maxHeight: 400,
                                  },
                                },
                              }}
                            >
                              <MenuItem value="">
                                <em style={{ color: '#999' }}>Where are you traveling to?</em>
                              </MenuItem>
                              {Object.keys(countriesAndStates).map((country) => (
                                <MenuItem 
                                  key={country} 
                                  value={country}
                                  sx={{
                                    '&:hover': {
                                      backgroundColor: '#f0f7ff',
                                    }
                                  }}
                                >
                                  {country}
                                </MenuItem>
                              ))}
                            </StyledSelect>
                          </FormControl>
                        </Grid>

                        {destinationCountry && (
                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Destination State/Province
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={destinationState}
                                onChange={(e) => setDestinationState(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                      maxHeight: 400,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>
                                    Select state/province in {destinationCountry}
                                  </em>
                                </MenuItem>
                                {countriesAndStates[destinationCountry]?.map((state) => (
                                  <MenuItem 
                                    key={state} 
                                    value={state}
                                    sx={{
                                      '&:hover': {
                                        backgroundColor: '#f0f7ff',
                                      }
                                    }}
                                  >
                                    {state}
                                  </MenuItem>
                                ))}
                              </StyledSelect>
                            </FormControl>
                          </Grid>
                        )}
                      </Grid>
                    </CardContent>
                  </Card>

                  {/* Flight Reservation Section */}
                  {serviceType === 'flights' && (
                    <Card sx={{ mb: 4, boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            color: '#333',
                            mb: 3,
                            fontWeight: 600,
                            fontSize: '1.1rem',
                            borderBottom: '2px solid #1976d2',
                            paddingBottom: 1,
                            display: 'inline-block'
                          }}
                        >
                          Flight Reservation Details
                        </Typography>
                        
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Trip Type *
                            </Typography>
                            <RadioGroup
                              row
                              value={tripType}
                              onChange={(e) => setTripType(e.target.value)}
                              sx={{ mt: 1 }}
                            >
                              <FormControlLabel 
                                value="one-way" 
                                control={<Radio />} 
                                label="One Way" 
                                sx={{ color: '#666666' }}
                              />
                              <FormControlLabel 
                                value="round-trip" 
                                control={<Radio />} 
                                label="Round Trip" 
                                sx={{ color: '#666666' }}
                              />
                            </RadioGroup>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Number of Passengers *
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="number"
                              placeholder="How many passengers?"
                              variant="outlined"
                              value={numberOfPassengers}
                              onChange={(e) => setNumberOfPassengers(e.target.value)}
                              inputProps={{ min: 1 }}
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Departure City *
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={departureCity}
                                onChange={(e) => setDepartureCity(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                      maxHeight: 400,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Select departure city</em>
                                </MenuItem>
                                {popularCities.map((city) => (
                                  <MenuItem 
                                    key={city} 
                                    value={city}
                                    sx={{
                                      '&:hover': {
                                        backgroundColor: '#f0f7ff',
                                      }
                                    }}
                                  >
                                    {city}
                                  </MenuItem>
                                ))}
                              </StyledSelect>
                            </FormControl>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Arrival City *
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={arrivalCity}
                                onChange={(e) => setArrivalCity(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                      maxHeight: 400,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Select arrival city</em>
                                </MenuItem>
                                {popularCities.map((city) => (
                                  <MenuItem 
                                    key={city} 
                                    value={city}
                                    sx={{
                                      '&:hover': {
                                        backgroundColor: '#f0f7ff',
                                      }
                                    }}
                                  >
                                    {city}
                                  </MenuItem>
                                ))}
                              </StyledSelect>
                            </FormControl>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Departure Date *
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="date"
                              variant="outlined"
                              value={flightDepartureDate}
                              onChange={(e) => setFlightDepartureDate(e.target.value)}
                              InputLabelProps={{
                                shrink: true,
                              }}
                            />
                          </Grid>

                          {tripType === 'round-trip' && (
                            <Grid item xs={12} sm={6}>
                              <Typography
                                sx={{
                                  color: '#666666',
                                  mb: 1,
                                  fontSize: '0.9rem',
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                }}
                              >
                                Return Date *
                              </Typography>
                              <StyledTextField
                                fullWidth
                                type="date"
                                variant="outlined"
                                value={flightReturnDate}
                                onChange={(e) => setFlightReturnDate(e.target.value)}
                                InputLabelProps={{
                                  shrink: true,
                                }}
                              />
                            </Grid>
                          )}

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Flight Class *
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={flightClass}
                                onChange={(e) => setFlightClass(e.target.value)}
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="economy" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Economy Class
                                </MenuItem>
                                <MenuItem value="premium-economy" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Premium Economy
                                </MenuItem>
                                <MenuItem value="business" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Business Class
                                </MenuItem>
                                <MenuItem value="first" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  First Class
                                </MenuItem>
                              </StyledSelect>
                            </FormControl>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Preferred Airline (Optional)
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={preferredAirline}
                                onChange={(e) => setPreferredAirline(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                      maxHeight: 400,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Any airline</em>
                                </MenuItem>
                                {popularAirlines.map((airline) => (
                                  <MenuItem 
                                    key={airline} 
                                    value={airline}
                                    sx={{
                                      '&:hover': {
                                        backgroundColor: '#f0f7ff',
                                      }
                                    }}
                                  >
                                    {airline}
                                  </MenuItem>
                                ))}
                              </StyledSelect>
                            </FormControl>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  )}

                  {/* Hotel Reservation Section */}
                  {serviceType === 'hotels' && (
                    <Card sx={{ mb: 4, boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            color: '#333',
                            mb: 3,
                            fontWeight: 600,
                            fontSize: '1.1rem',
                            borderBottom: '2px solid #1976d2',
                            paddingBottom: 1,
                            display: 'inline-block'
                          }}
                        >
                          Hotel Reservation Details
                        </Typography>
                        
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Hotel Destination City *
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={hotelDestinationCity}
                                onChange={(e) => setHotelDestinationCity(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                      maxHeight: 400,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Select destination city</em>
                                </MenuItem>
                                {popularCities.map((city) => (
                                  <MenuItem 
                                    key={city} 
                                    value={city}
                                    sx={{
                                      '&:hover': {
                                        backgroundColor: '#f0f7ff',
                                      }
                                    }}
                                  >
                                    {city}
                                  </MenuItem>
                                ))}
                              </StyledSelect>
                            </FormControl>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Number of Guests *
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="number"
                              placeholder="How many guests?"
                              variant="outlined"
                              value={numberOfGuests}
                              onChange={(e) => setNumberOfGuests(e.target.value)}
                              inputProps={{ min: 1 }}
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Check-in Date *
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="date"
                              variant="outlined"
                              value={checkInDate}
                              onChange={(e) => setCheckInDate(e.target.value)}
                              InputLabelProps={{
                                shrink: true,
                              }}
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Check-out Date *
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="date"
                              variant="outlined"
                              value={checkOutDate}
                              onChange={(e) => setCheckOutDate(e.target.value)}
                              InputLabelProps={{
                                shrink: true,
                              }}
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Number of Rooms *
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="number"
                              placeholder="How many rooms?"
                              variant="outlined"
                              value={numberOfRooms}
                              onChange={(e) => setNumberOfRooms(e.target.value)}
                              inputProps={{ min: 1 }}
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Room Type (Optional)
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={roomType}
                                onChange={(e) => setRoomType(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Any room type</em>
                                </MenuItem>
                                <MenuItem value="standard" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Standard Room
                                </MenuItem>
                                <MenuItem value="deluxe" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Deluxe Room
                                </MenuItem>
                                <MenuItem value="suite" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Suite
                                </MenuItem>
                                <MenuItem value="family" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Family Room
                                </MenuItem>
                                <MenuItem value="executive" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Executive Room
                                </MenuItem>
                              </StyledSelect>
                            </FormControl>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Budget Range (Optional)
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={hotelBudget}
                                onChange={(e) => setHotelBudget(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Select budget range</em>
                                </MenuItem>
                                <MenuItem value="budget" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Budget ($50-$100 per night)
                                </MenuItem>
                                <MenuItem value="mid-range" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Mid-range ($100-$250 per night)
                                </MenuItem>
                                <MenuItem value="luxury" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Luxury ($250-$500 per night)
                                </MenuItem>
                                <MenuItem value="ultra-luxury" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Ultra-luxury ($500+ per night)
                                </MenuItem>
                              </StyledSelect>
                            </FormControl>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  )}

                  {/* Visa Details Section */}
                  {serviceType === 'visa' && (
                    <Card sx={{ mb: 4, boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            color: '#333',
                            mb: 3,
                            fontWeight: 600,
                            fontSize: '1.1rem',
                            borderBottom: '2px solid #1976d2',
                            paddingBottom: 1,
                            display: 'inline-block'
                          }}
                        >
                          Visa Details
                        </Typography>
                        
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Your Age
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="number"
                              placeholder="Enter your age"
                              variant="outlined"
                            />
                          </Grid>
                          
                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Gender
                            </Typography>
                            <RadioGroup
                              row
                              value={gender}
                              onChange={(e) => setGender(e.target.value)}
                              sx={{ mt: 1 }}
                            >
                              <FormControlLabel 
                                value="male" 
                                control={<Radio />} 
                                label="Male" 
                                sx={{ color: '#666666' }}
                              />
                              <FormControlLabel 
                                value="female" 
                                control={<Radio />} 
                                label="Female" 
                                sx={{ color: '#666666' }}
                              />
                            </RadioGroup>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Number of Visas
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="number"
                              placeholder="How many visas?"
                              variant="outlined"
                              inputProps={{ min: 1 }}
                            />
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Visa Type
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={visaType}
                                onChange={(e) => setVisaType(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Select visa type</em>
                                </MenuItem>
                                <MenuItem value="tourist" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Tourist Visa
                                </MenuItem>
                                <MenuItem value="business" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Business Visa
                                </MenuItem>
                                <MenuItem value="student" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Student Visa
                                </MenuItem>
                                <MenuItem value="work" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Work Visa
                                </MenuItem>
                                <MenuItem value="other" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                                  Other
                                </MenuItem>
                              </StyledSelect>
                            </FormControl>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Which Country's Visa Do You Want?
                            </Typography>
                            <FormControl fullWidth>
                              <StyledSelect
                                value={visaCountry}
                                onChange={(e) => setVisaCountry(e.target.value)}
                                displayEmpty
                                MenuProps={{
                                  PaperProps: {
                                    sx: {
                                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                                      borderRadius: '12px',
                                      border: '1px solid #e0e0e0',
                                      mt: 1,
                                      maxHeight: 400,
                                    },
                                  },
                                }}
                              >
                                <MenuItem value="">
                                  <em style={{ color: '#999' }}>Select visa country</em>
                                </MenuItem>
                                {Object.keys(countriesAndStates).map((country) => (
                                  <MenuItem 
                                    key={country} 
                                    value={country}
                                    sx={{
                                      '&:hover': {
                                        backgroundColor: '#f0f7ff',
                                      }
                                    }}
                                  >
                                    {country}
                                  </MenuItem>
                                ))}
                              </StyledSelect>
                            </FormControl>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  )}

                  {/* Tours Section */}
                  {serviceType === 'tours' && (
                    <Card sx={{ mb: 4, boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            color: '#333',
                            mb: 3,
                            fontWeight: 600,
                            fontSize: '1.1rem',
                            borderBottom: '2px solid #1976d2',
                            paddingBottom: 1,
                            display: 'inline-block'
                          }}
                        >
                          Travel Details
                        </Typography>
                        
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Departure Date
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="date"
                              variant="outlined"
                              InputLabelProps={{
                                shrink: true,
                              }}
                            />
                          </Grid>
                          
                          <Grid item xs={12} sm={6}>
                            <Typography
                              sx={{
                                color: '#666666',
                                mb: 1,
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              Number of Travelers
                            </Typography>
                            <StyledTextField
                              fullWidth
                              type="number"
                              placeholder="How many people?"
                              variant="outlined"
                            />
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  )}

                  {/* Message Section */}
                  <Card sx={{ mb: 4, boxShadow: 'none', border: '1px solid #f0f0f0' }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          color: '#333',
                          mb: 3,
                          fontWeight: 600,
                          fontSize: '1.1rem',
                          borderBottom: '2px solid #1976d2',
                          paddingBottom: 1,
                          display: 'inline-block'
                        }}
                      >
                        Your Message
                      </Typography>
                      
                      <Typography
                        sx={{
                          color: '#666666',
                          mb: 1,
                          fontSize: '0.9rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                        }}
                      >
                        Tell us about your requirements
                      </Typography>
                      <StyledTextField
                        fullWidth
                        multiline
                        rows={4}
                        variant="outlined"
                        placeholder="Please provide details about your travel requirements, special requests, budget considerations, or any questions you have..."
                      />
                    </CardContent>
                  </Card>

                  {/* Submit Button */}
                  <Box sx={{ textAlign: 'center', mt: 4 }}>
                    <Button
                      variant="contained"
                      size="large"
                      sx={{
                        py: 2,
                        px: 6,
                        borderRadius: '50px',
                        bgcolor: 'black',
                        color: 'white',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          bgcolor: '#333333',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 12px 35px rgba(0, 0, 0, 0.2)',
                        },
                      }}
                    >
                      Send My Request
                    </Button>
                  </Box>
                </Box>
              </Paper>
            </Grid>

            {/* Contact Details */}
            <Grid item xs={12} md={5}>
              <Stack spacing={3}>
                {/* GET IN TOUCH Box */}
                <Paper
                  sx={{
                    p: 4,
                    bgcolor: 'white',
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #e0e0e0',
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 3,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      fontSize: '1.3rem',
                      textAlign: 'center',
                    }}
                  >
                    Our Offices
                  </Typography>

                  {/* Country Selection */}
                  <Box sx={{ mb: 4 }}>
                    <Typography
                      sx={{
                        color: '#666666',
                        mb: 1,
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                      }}
                    >
                      Select Office Location
                    </Typography>
                    <FormControl fullWidth>
                      <StyledSelect
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        MenuProps={{
                          PaperProps: {
                            sx: {
                              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
                              borderRadius: '12px',
                              border: '1px solid #e0e0e0',
                              mt: 1,
                            },
                          },
                        }}
                      >
                        <MenuItem value="juba" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                          🇸🇸 Juba, Republic of South Sudan
                        </MenuItem>
                        <MenuItem value="nairobi" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                          🇰🇪 Nairobi, Kenya
                        </MenuItem>
                        <MenuItem value="khartoum" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                          🇸🇩 Khartoum, Sudan
                        </MenuItem>
                        <MenuItem value="ajmer" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                          🇮🇳 Ajmer, India
                        </MenuItem>
                        <MenuItem value="kampala" sx={{ '&:hover': { backgroundColor: '#f0f7ff' } }}>
                          🇺🇬 Kampala, Uganda
                        </MenuItem>
                      </StyledSelect>
                    </FormControl>
                  </Box>

                  <Divider sx={{ my: 3 }} />

                  {/* Dynamic Contact Information */}
                  <Stack spacing={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Phone size={20} color="#1976d2" />
                      <Box>
                        <Typography sx={{ fontWeight: 600, mb: 0.5, color: 'black', fontSize: '1rem' }}>
                          Phone:
                        </Typography>
                        <Typography sx={{ color: '#666666' }}>
                          {officeLocations[selectedCountry].phone}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Mail size={20} color="#1976d2" />
                      <Box>
                        <Typography sx={{ fontWeight: 600, mb: 0.5, color: 'black', fontSize: '1rem' }}>
                          Email:
                        </Typography>
                        <Typography sx={{ color: '#666666' }}>
                          {officeLocations[selectedCountry].email}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                      <MapPin size={20} color="#1976d2" style={{ marginTop: '4px', flexShrink: 0 }} />
                      <Box>
                        <Typography sx={{ fontWeight: 600, mb: 0.5, color: 'black', fontSize: '1rem' }}>
                          Address:
                        </Typography>
                        <Typography sx={{ mb: 0.5, color: '#666666', fontStyle: 'italic' }}>
                          {officeLocations[selectedCountry].company}
                        </Typography>
                        <Typography sx={{ color: '#666666' }}>
                          {officeLocations[selectedCountry].address}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Clock size={20} color="#1976d2" />
                      <Box>
                        <Typography sx={{ fontWeight: 600, mb: 0.5, color: 'black', fontSize: '1rem' }}>
                          Office Hours:
                        </Typography>
                        <Typography sx={{ mb: 1, color: '#666666' }}>
                          Monday - Saturday: 9:00 AM to 7:00 PM
                        </Typography>
                        <Typography sx={{ color: '#666666' }}>
                          Sunday: Closed
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </Paper>

                {/* ENHANCED SOCIAL MEDIA Box */}
                <Paper
                  sx={{
                    p: 4,
                    bgcolor: 'white',
                    borderRadius: 3,
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #e0e0e0',
                  }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      mb: 4,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      fontSize: '1.3rem',
                      textAlign: 'center',
                    }}
                  >
                    Connect With Us
                  </Typography>

                  {/* Social Media Icons Grid */}
                  <Grid container spacing={2} sx={{ mb: 4 }}>
                    {socialMediaLinks.slice(0, 4).map((social, index) => {
                      const IconComponent = social.icon;
                      return (
                        <Grid item xs={6} sm={3} key={index}>
                          <Box sx={{ textAlign: 'center' }}>
                            <SocialMediaButton
                              bgcolor={social.color}
                              onClick={() => window.open(social.url, '_blank')}
                              title={`Follow us on ${social.name}`}
                            >
                              <IconComponent size={24} />
                            </SocialMediaButton>
                            <Typography
                              sx={{
                                mt: 1,
                                fontSize: '0.75rem',
                                fontWeight: 500,
                                color: '#666666',
                              }}
                            >
                              {social.name}
                            </Typography>
                          </Box>
                        </Grid>
                      );
                    })}
                  </Grid>

                  {/* Social Media Details */}
                  <Stack spacing={2.5}>
                    <Typography
                      sx={{
                        textAlign: 'center',
                        color: '#666666',
                        fontSize: '0.9rem',
                        fontStyle: 'italic',
                        py: 2
                      }}
                    >
                      Follow us on social media for travel tips, deals, and updates!
                    </Typography>
                  </Stack>

                  {/* WhatsApp Direct Contact */}
                  <Divider sx={{ my: 3 }} />
                  
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 2,
                      cursor: 'pointer',
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: '#25D36615',
                      border: '1px solid #25D36630',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: '#25D36625',
                        transform: 'translateY(-2px)',
                      }
                    }}
                    onClick={() => window.open(socialMediaLinks[5].url, '_blank')}
                  >
                    <MessageCircle size={24} color="#25D366" />
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontWeight: 600, color: 'black', fontSize: '0.95rem' }}>
                        WhatsApp Us Directly
                      </Typography>
                      <Typography sx={{ color: '#666666', fontSize: '0.85rem' }}>
                        Quick support & instant replies
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

function App() {
  return <ContactUsPage />;
}

export default App;