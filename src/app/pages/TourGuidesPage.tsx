import React, { useState } from 'react';
import { Star, Languages, Award, Calendar as CalendarIcon, Clock } from 'lucide-react';
import { Card, CardContent, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar } from '../components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { tourGuides } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';
import { format } from 'date-fns';

export const TourGuidesPage: React.FC = () => {
  const { addToCart } = useApp();
  const [selectedGuide, setSelectedGuide] = useState<typeof tourGuides[0] | null>(null);
  const [bookingDate, setBookingDate] = useState<Date>();
  const [duration, setDuration] = useState<string>('2');
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleBooking = () => {
    if (!selectedGuide || !bookingDate || !duration) {
      toast.error('Please fill in all booking details');
      return;
    }

    const hours = parseInt(duration);
    const totalPrice = selectedGuide.pricePerHour * hours;

    addToCart({
      id: `guide-${selectedGuide.id}-${bookingDate.getTime()}`,
      type: 'guide',
      name: `Tour Guide: ${selectedGuide.name}`,
      price: totalPrice,
      quantity: 1,
      details: {
        guideId: selectedGuide.id,
        guideName: selectedGuide.name,
        date: bookingDate.toISOString(),
        duration: hours,
        pricePerHour: selectedGuide.pricePerHour
      }
    });

    toast.success(`Tour guide booking added to cart`);
    setDialogOpen(false);
    setBookingDate(undefined);
    setDuration('2');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Tour Guides</h1>
          <p className="text-muted-foreground">
            Book experienced local guides to enhance your museum experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tourGuides.map((guide) => (
            <Card key={guide.id} className="overflow-hidden">
              <div className="relative h-64">
                <ImageWithFallback
                  src={guide.photo}
                  alt={guide.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{guide.name}</h3>
                
                <div className="flex items-center mb-3">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="ml-1 font-semibold">{guide.rating}</span>
                  <span className="ml-1 text-sm text-muted-foreground">({guide.reviews} reviews)</span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-start">
                    <Languages className="h-4 w-4 text-primary mr-2 mt-0.5" />
                    <div className="flex flex-wrap gap-1">
                      {guide.languages.map(lang => (
                        <Badge key={lang} variant="secondary" className="text-xs">{lang}</Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Award className="h-4 w-4 text-primary mr-2 mt-0.5" />
                    <div className="text-sm text-muted-foreground">
                      {guide.specialties.slice(0, 2).join(', ')}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-muted-foreground">Rate per hour</span>
                    <span className="font-bold text-primary">Rp {guide.pricePerHour.toLocaleString('id-ID')}</span>
                  </div>
                  
                  <Dialog open={dialogOpen && selectedGuide?.id === guide.id} onOpenChange={(open) => {
                    setDialogOpen(open);
                    if (open) setSelectedGuide(guide);
                  }}>
                    <DialogTrigger asChild>
                      <Button className="w-full">Book Now</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Book {guide.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 pt-4">
                        <div>
                          <Label>Tour Date</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button variant="outline" className="w-full justify-start text-left mt-2">
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {bookingDate ? format(bookingDate, 'PPP') : 'Select date'}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={bookingDate}
                                onSelect={setBookingDate}
                                disabled={(date) => {
                                  const dateStr = format(date, 'yyyy-MM-dd');
                                  return !guide.availability.includes(dateStr);
                                }}
                              />
                            </PopoverContent>
                          </Popover>
                          <p className="text-xs text-muted-foreground mt-1">
                            Guide is available on highlighted dates
                          </p>
                        </div>

                        <div>
                          <Label>Duration (hours)</Label>
                          <Select value={duration} onValueChange={setDuration}>
                            <SelectTrigger className="mt-2">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1 hour</SelectItem>
                              <SelectItem value="2">2 hours</SelectItem>
                              <SelectItem value="3">3 hours</SelectItem>
                              <SelectItem value="4">4 hours</SelectItem>
                              <SelectItem value="6">6 hours (Half day)</SelectItem>
                              <SelectItem value="8">8 hours (Full day)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {bookingDate && duration && (
                          <div className="pt-4 border-t">
                            <div className="flex justify-between mb-2">
                              <span>Rate per hour:</span>
                              <span>Rp {guide.pricePerHour.toLocaleString('id-ID')}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                              <span>Duration:</span>
                              <span>{duration} hours</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg">
                              <span>Total:</span>
                              <span className="text-primary">
                                Rp {(guide.pricePerHour * parseInt(duration)).toLocaleString('id-ID')}
                              </span>
                            </div>
                          </div>
                        )}

                        <Button className="w-full" onClick={handleBooking}>
                          Add to Cart
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
