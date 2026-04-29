"use client"

import { useState } from "react"
import {
  Plus,
  Minus,
  ShoppingCart,
  Search,
  UtensilsCrossed,
  Bike,
  ShoppingBag,
  X,
  Printer,
  CreditCard,
  Trash2,
  StickyNote,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"

const categories = [
  { id: "all", name: "All Items" },
  { id: "main", name: "Main Course" },
  { id: "bbq", name: "BBQ" },
  { id: "appetizers", name: "Appetizers" },
  { id: "beverages", name: "Beverages" },
  { id: "desserts", name: "Desserts" },
]

const products = [
  { id: 1, name: "Chicken Karahi", category: "main", variants: [{ name: "Half", price: 1200 }, { name: "Full", price: 2200 }] },
  { id: 2, name: "Mutton Biryani", category: "main", variants: [{ name: "Single", price: 450 }, { name: "Double", price: 800 }] },
  { id: 3, name: "Chicken Biryani", category: "main", variants: [{ name: "Single", price: 350 }, { name: "Double", price: 650 }] },
  { id: 4, name: "Daal Makhni", category: "main", variants: [{ name: "Regular", price: 350 }, { name: "Large", price: 550 }] },
  { id: 5, name: "Chicken Tikka", category: "bbq", variants: [{ name: "Half", price: 600 }, { name: "Full", price: 1100 }] },
  { id: 6, name: "Seekh Kebab", category: "bbq", variants: [{ name: "2 Pcs", price: 400 }, { name: "4 Pcs", price: 750 }] },
  { id: 7, name: "Malai Boti", category: "bbq", variants: [{ name: "Half", price: 650 }, { name: "Full", price: 1200 }] },
  { id: 8, name: "Samosa", category: "appetizers", variants: [{ name: "2 Pcs", price: 100 }, { name: "4 Pcs", price: 180 }] },
  { id: 9, name: "Pakora", category: "appetizers", variants: [{ name: "Plate", price: 150 }] },
  { id: 10, name: "Fresh Lime", category: "beverages", variants: [{ name: "Regular", price: 80 }, { name: "Large", price: 120 }] },
  { id: 11, name: "Lassi", category: "beverages", variants: [{ name: "Sweet", price: 120 }, { name: "Salty", price: 100 }] },
  { id: 12, name: "Gulab Jamun", category: "desserts", variants: [{ name: "2 Pcs", price: 150 }, { name: "4 Pcs", price: 280 }] },
  { id: 13, name: "Kheer", category: "desserts", variants: [{ name: "Bowl", price: 200 }] },
]

const availableTables = [
  { id: 1, name: "Table 1" },
  { id: 3, name: "Table 3" },
  { id: 6, name: "Table 6" },
  { id: 8, name: "Table 8" },
  { id: 10, name: "Table 10" },
  { id: 11, name: "VIP 1" },
]

interface CartItem {
  productId: number
  name: string
  variant: string
  price: number
  quantity: number
}

export default function OrdersPage() {
  const [orderType, setOrderType] = useState<"dine-in" | "takeaway" | "delivery">("dine-in")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [cart, setCart] = useState<CartItem[]>([])
  const [isVariantOpen, setIsVariantOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)
  const [selectedTable, setSelectedTable] = useState<string>("")
  const [orderNotes, setOrderNotes] = useState("")
  const [isNotesOpen, setIsNotesOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleProductClick = (product: typeof products[0]) => {
    if (product.variants.length === 1) {
      addToCart(product, product.variants[0])
    } else {
      setSelectedProduct(product)
      setIsVariantOpen(true)
    }
  }

  const addToCart = (product: typeof products[0], variant: { name: string; price: number }) => {
    const existingItem = cart.find(
      (item) => item.productId === product.id && item.variant === variant.name
    )

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === product.id && item.variant === variant.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCart([
        ...cart,
        {
          productId: product.id,
          name: product.name,
          variant: variant.name,
          price: variant.price,
          quantity: 1,
        },
      ])
    }
    setIsVariantOpen(false)
  }

  const updateQuantity = (productId: number, variant: string, delta: number) => {
    setCart(
      cart
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (productId: number, variant: string) => {
    setCart(cart.filter((item) => !(item.productId === productId && item.variant === variant)))
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = Math.round(subtotal * 0.16)
  const total = subtotal + tax

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Left Panel - Products */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Order Type Selector */}
        <div className="flex gap-2 mb-4">
          <Button
            variant={orderType === "dine-in" ? "default" : "outline"}
            className="flex-1"
            onClick={() => setOrderType("dine-in")}
          >
            <UtensilsCrossed className="h-4 w-4 mr-2" />
            Dine-in
          </Button>
          <Button
            variant={orderType === "takeaway" ? "default" : "outline"}
            className="flex-1"
            onClick={() => setOrderType("takeaway")}
          >
            <ShoppingBag className="h-4 w-4 mr-2" />
            Takeaway
          </Button>
          <Button
            variant={orderType === "delivery" ? "default" : "outline"}
            className="flex-1"
            onClick={() => setOrderType("delivery")}
          >
            <Bike className="h-4 w-4 mr-2" />
            Delivery
          </Button>
        </div>

        {/* Table Selection for Dine-in */}
        {orderType === "dine-in" && (
          <div className="mb-4">
            <Select value={selectedTable} onValueChange={setSelectedTable}>
              <SelectTrigger>
                <SelectValue placeholder="Select Table" />
              </SelectTrigger>
              <SelectContent>
                {availableTables.map((table) => (
                  <SelectItem key={table.id} value={String(table.id)}>
                    {table.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <ScrollArea className="flex-1">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 pr-4">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => handleProductClick(product)}
                className="rounded-xl border border-border bg-card p-4 text-left hover:border-primary hover:shadow-md transition-all"
              >
                <div className="aspect-square rounded-lg bg-muted flex items-center justify-center mb-3">
                  <UtensilsCrossed className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <p className="font-medium text-card-foreground text-sm truncate">
                  {product.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {product.variants.length > 1
                    ? `PKR ${product.variants[0].price} - ${product.variants[product.variants.length - 1].price}`
                    : `PKR ${product.variants[0].price}`}
                </p>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Right Panel - Cart */}
      <div className="w-96 flex flex-col rounded-xl border border-border bg-card">
        {/* Cart Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <span className="font-semibold text-card-foreground">Current Order</span>
            </div>
            <Badge variant="outline">
              {cart.length} items
            </Badge>
          </div>
          {orderType === "dine-in" && selectedTable && (
            <p className="text-sm text-muted-foreground mt-1">
              {availableTables.find(t => String(t.id) === selectedTable)?.name}
            </p>
          )}
        </div>

        {/* Cart Items */}
        <ScrollArea className="flex-1 p-4">
          {cart.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
              <p className="text-muted-foreground">Cart is empty</p>
              <p className="text-sm text-muted-foreground">Add items to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variant}`}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-card-foreground text-sm truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.variant}</p>
                    <p className="text-sm font-medium text-primary">
                      PKR {item.price * item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.productId, item.variant, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.productId, item.variant, 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive"
                      onClick={() => removeFromCart(item.productId, item.variant)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {/* Order Notes */}
        {orderNotes && (
          <div className="px-4 py-2 border-t border-border">
            <div className="flex items-start gap-2 p-2 rounded-lg bg-muted/50">
              <StickyNote className="h-4 w-4 text-muted-foreground mt-0.5" />
              <p className="text-sm text-muted-foreground flex-1">{orderNotes}</p>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setOrderNotes("")}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        )}

        {/* Cart Footer */}
        <div className="p-4 border-t border-border space-y-3">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-card-foreground">PKR {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (16%)</span>
              <span className="text-card-foreground">PKR {tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-semibold text-base pt-2 border-t border-border">
              <span className="text-card-foreground">Total</span>
              <span className="text-primary">PKR {total.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => setIsNotesOpen(true)}
            >
              <StickyNote className="h-4 w-4 mr-1" />
              Notes
            </Button>
            <Button variant="outline" size="sm" className="flex-1" disabled={cart.length === 0}>
              <Printer className="h-4 w-4 mr-1" />
              KOT
            </Button>
          </div>

          <Button className="w-full" size="lg" disabled={cart.length === 0}>
            <CreditCard className="h-4 w-4 mr-2" />
            Place Order - PKR {total.toLocaleString()}
          </Button>
        </div>
      </div>

      {/* Variant Selection Dialog */}
      <Dialog open={isVariantOpen} onOpenChange={setIsVariantOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
            <DialogDescription>Select a variant</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-4">
            {selectedProduct?.variants.map((variant) => (
              <button
                key={variant.name}
                onClick={() => addToCart(selectedProduct, variant)}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all"
              >
                <span className="font-medium">{variant.name}</span>
                <span className="text-primary font-semibold">PKR {variant.price}</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Notes Dialog */}
      <Dialog open={isNotesOpen} onOpenChange={setIsNotesOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Order Notes</DialogTitle>
            <DialogDescription>Add special instructions for this order</DialogDescription>
          </DialogHeader>
          <Textarea
            placeholder="e.g., No onions, extra spicy, allergies..."
            value={orderNotes}
            onChange={(e) => setOrderNotes(e.target.value)}
            rows={4}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNotesOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsNotesOpen(false)}>Save Notes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
