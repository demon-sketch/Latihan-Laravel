import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Head, Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";

type Product = {
    id: number;
    name: string;
    slug: string;
    price: string | number;
    stock: number;
    description: string | null;
};

interface Props {
    product: Product;
}

export default function Edit({ product }: Props) {
    const form = useForm({
        name: product.name || "",
        price: product.price || "",
        stock: product.stock || "",
        description: product.description || "",
    });

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        form.put(`/product/${product.id}`);
    };

    return (
        <>
            <Head title={`Edit Produk: ${product.name}`} />

            <div className="flex h-full flex-1 flex-col p-4">
                <Card className="w-full max-w-2xl">
                    <CardHeader>
                        <CardTitle>Edit Produk</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <form className="grid gap-6" onSubmit={submit}>
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Produk</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={form.data.name}
                                    onChange={(event) =>
                                        form.setData("name", event.target.value)
                                    }
                                    autoComplete="off"
                                    placeholder="Masukkan nama produk"
                                    required
                                />
                                <InputError message={form.errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="price">Harga</Label>
                                <Input
                                    id="price"
                                    name="price"
                                    type="number"
                                    value={form.data.price}
                                    onChange={(event) =>
                                        form.setData("price", event.target.value)
                                    }
                                    placeholder="Contoh: 150000"
                                    required
                                />
                                <InputError message={form.errors.price} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="stock">Stok</Label>
                                <Input
                                    id="stock"
                                    name="stock"
                                    type="number"
                                    value={form.data.stock}
                                    onChange={(event) =>
                                        form.setData("stock", event.target.value)
                                    }
                                    placeholder="Masukkan jumlah stok"
                                    required
                                />
                                <InputError message={form.errors.stock} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Deskripsi (Opsional)</Label>
                                <textarea
                                    id="description"
                                    name="description"
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={form.data.description}
                                    onChange={(event) =>
                                        form.setData("description", event.target.value)
                                    }
                                    placeholder="Masukkan detail produk"
                                />
                                <InputError message={form.errors.description} />
                            </div>

                            <div className="flex items-center gap-3">
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                >
                                    {form.processing ? "Memperbarui..." : "Perbarui"}
                                </Button>
                                <Button
                                    variant="outline"
                                    render={<Link href="/products" />}
                                    nativeButton={false}
                                >
                                    Batal
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Edit.layout = {
    breadcrumbs: [
        {
            title: "Product Management",
            href: "/products",
        },
        {
            title: "Edit Produk",
            href: "#",
        },
    ],
};
