const {request, response} = require("express");
const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");
const { Product, ProductSize, ProductColour, Image } = require("../models");
const Images = require("../models/Images");


const getProductAll = async (req = request, res = response) => {
    // const sessionId = req.headers['x-session-id'];
    let nBrands = []
    const {uid} = req.body;
    const {page = 0, limit=10, sp:search="",or="",dp="",brands=[]} = req.query;
    if(!Array.isArray(brands)){ nBrands.push(brands)}else{console.log(brands); nBrands = brands};
    
    // if(!uid) {
    //     return res.status(401).json({
    //         ok: false,
    //         msg:'un error a ocurrido, inicie sesion nuevamente, si esto continua contacte a soporte'
    //     })
    // }

    // if(!bcrypt.compareSync(uid,sessionId)){
    //       return res.status(401).json({
    //           ok:false,
    //           msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
    //       })
    //   }
 
      const matchstage = {$match:{state:true}}
      const sortStage = {$sort:{}};
      if(search!=="") matchstage.$match['productname'] = {$regex:search,$options:"i"};
      if(dp!==""&dp!=="all") matchstage.$match['department.departmentname'] = dp;
      if(nBrands.length>0) matchstage.$match['brand.brandname'] = {$in:nBrands}
      switch(or){
        case 'newest':
            sortStage.$sort['createdAt']=-1;
        break;
        case 'oldest':
            sortStage.$sort['createdAt']=1;
            break;
        case 'price-low':
            sortStage.$sort['price']=1;
            break;
        case 'price-high':
            sortStage.$sort['price']=-1;
            break;
        case 'popular':
            sortStage.$sort['nclicks'] = -1;
            break;
        default:
            sortStage.$sort['nclicks'] = -1;
        }
        console.log(matchstage.$match);
        const [products, total] = await searchMethod(matchstage,sortStage,limit,page);
            const productsfixed = products.map((product) =>{
            product.productname = product.productname.slice(0,40)
            return product
        });
        res.status(200).json({
            ok: true,
            products:productsfixed,
            total:total[0]?.total||0
        })
} 

const searchMethod = async (matchstage,sortStage,limit,page) => {
        const pagejump = (Number(page)>0)?((Number(page)-1)*limit):0;
        return await Promise.all([Product.aggregate([
            {$lookup:{from:'brands',localField:'pmarca',foreignField:'_id',as:'brand'}},
            {$lookup:{from:'departments',localField:'pdepartment',foreignField:'_id',as:'department'}},
            {$lookup:{from:'images',localField:'_id',foreignField:'product',as:'images'}},
            {$unwind:'$brand'},
            {$unwind:'$department'},
            matchstage,
            sortStage,
            {$skip:pagejump},
            {$limit:Number(limit)},
            {
                $project:{
                    _id:0,
                    id:'$_id',
                    productname:1,
                    description:1,
                    price:{$toDouble:"$price" },
                    brand:{value:'$brand._id',label:"$brand.brandname"},
                    department:{value:'$department._id',label:'$department.departmentname'},
                    images:{
                        $map:{
                            input:"$images",
                            as:'image',
                            in:{
                                id: "$$image._id",
                                imgname: "$$image.imgname",
                                url: "$$image.url",
                                position:"$$image.position"
                            }
                        }
                    },
                    state:1,
                    available:1,
                    iscloth:1,
                },
            },
           ]),
        Product.aggregate([ {$lookup:{from:'brands',localField:'pmarca',foreignField:'_id',as:'brand'}},
        {$lookup:{from:'departments',localField:'pdepartment',foreignField:'_id',as:'department'}},
        {$lookup:{from:'images',localField:'_id',foreignField:'product',as:'images'}},
        {$unwind:'$brand'},
        {$unwind:'$department'},
        matchstage,
        sortStage,
        {$group:{
            _id:0,
            total:{$sum:1}
        }
        },
        {$project:{_id:0,total:1}}
        ])
        ])
}

const getProductLive = async (req = request, res = response) => {
    const sessionId = req.headers['x-session-id'];
    const {uid} = req.body;
    const {page = 0, limit=10, sp:search=""} = req.query;
    
    if(!uid) {
        return res.status(401).json({
            ok: false,
            msg:'un error a ocurrido, inicie sesion nuevamente, si esto continua contacte a soporte'
        })
    }

    if(!bcrypt.compareSync(uid,sessionId)){
          return res.status(401).json({
              ok:false,
              msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
          })
      }

    try{
        const products = await Product.find({productname:{$regex:search,$options:"i"},state:true});
        res.status(200).json({
            ok:true,    
            products: products
        })
    }catch(e){
        console.log(e);
        res.status(500).json({
            ok:false,
            msg:"Un error a ocurrido, intente nuevamente si este error persiste contacte a soporte"
        })
    }
}

const getProductById = async (req = request, res = response)=>{
    const {dudi} = req.params;
    try{
        let productdb = await Product.findById(dudi);
        const clickadd = Number(productdb.nclicks) + 1;
        productdb = await Product.findByIdAndUpdate(dudi,{nclicks:clickadd},{upsert:true});

        const product = await Product.aggregate([
            {$match:{_id:new mongoose.Types.ObjectId(dudi)}},
            {$lookup:{from:'brands',localField:'pmarca',foreignField:'_id',as:'brand'}},
            {$lookup:{from:'departments',localField:'pdepartment',foreignField:'_id',as:'department'}},
            {$lookup:{from:'sections',localField:'psection',foreignField:'_id',as:'section'}},
            {$lookup:{from:'productcolours',localField:'_id',foreignField:'product',as:'pcolours',}},
            {$lookup:{from:'productsizes',localField:'_id',foreignField:'product',as:'psizes'}},
            {$lookup:{from:'colours',localField:'pcolours.colour',foreignField:'_id',as:'colours'}},
            {$lookup:{from:'sizes',localField:'psizes.size',foreignField:'_id',as:'sizes'}},
            {$lookup:{from:'images',localField:'_id',foreignField:'product',as:'images'}},
            {$unwind:'$brand'},
            {$unwind:'$department'},
            {$unwind:'$section'},
            {
                $project:{
                    _id:0,
                    id:'$_id',
                    productname:1,
                    description:1,
                    nclicks:1,
                    price:{$toDouble:"$price" },
                    brand:{value:'$brand._id',label:"$brand.brandname"},
                    department:{value:'$department._id',label:'$department.departmentname'},
                    section:{value:'$section._id',label:'$section.sectionname'},
                    colours:{
                        $map:{
                            input:"$colours",
                            as:'color',
                            in:{
                                value: "$$color._id",
                                label: "$$color.colourname",
                                id: "$$color._id",
                                color: "$$color.colourcode"
                            }
                        }
                    },
                    sizes:{
                        $map:{
                            input:"$sizes",
                            as:'size',
                            in:{
                                value: "$$size._id",
                                label: "$$size.size",
                                id: "$$size._id",
                                category: "$$size.category"
                            }
                        }
                    },
                    images:{
                        $map:{
                            input:"$images",
                            as:'image',
                            in:{
                                id: "$$image._id",
                                imgname: "$$image.imgname",
                                url: "$$image.url",
                                position:"$$image.position"
                            }
                        }
                    },
                    state:1,
                    available:1,
                    iscloth:1,
                },
            }
        ]);
        if(!product.length > 0){
            return res.status(500).json({
                ok:false,
                msg: `algo ocurrio, intente nuevamente si esto continua contacte a soporte`
            })
        }
        if(!product[0].state){
            return res.status(401).json({
                ok:false,
                msg: `el producto con id ${dudi} no existe`
            })
        }

        res.status(200).json({
            ok: true,
            product:product[0]
        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg:"Un error a ocurrido, intente nuevamente si este error persiste contacte a soporte"
        })
    }
}

const getLastestProducts = async (req=request, res=response)=>{
    const sessionId = req.headers['x-session-id'];
    const {uid} = req.body;
    
    if(!uid){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
        })
    }

    if(!bcrypt.compareSync(uid,sessionId)){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
        })
    }
    try{
        
        const products = await Product.aggregate([
            {$match:{state:true}},
            {$lookup:{from:'brands',localField:'pmarca',foreignField:'_id',as:'brand'}},
            {$lookup:{from:'departments',localField:'pdepartment',foreignField:'_id',as:'department'}},
            {$lookup:{from:'sections',localField:'psection',foreignField:'_id',as:'section'}},
            {$lookup:{from:'productcolours',localField:'_id',foreignField:'product',as:'pcolours',}},
            {$lookup:{from:'productsizes',localField:'_id',foreignField:'product',as:'psizes'}},
            {$lookup:{from:'colours',localField:'pcolours.colour',foreignField:'_id',as:'colours'}},
            {$lookup:{from:'sizes',localField:'psizes.size',foreignField:'_id',as:'sizes'}},
            {$lookup:{from:'images',localField:'_id',foreignField:'product',as:'images'}},
            {$unwind:'$brand'},
            {$unwind:'$department'},
            {$unwind:'$section'},
            {
                $project:{
                    _id:0,
                    id:'$_id',
                    productname:1,
                    description:1,
                    price:{$toDouble:"$price" },
                    brand:"$brand.brandname",
                    department:'$department.departmentname',
                    section:'$section.sectionname',
                    createdAt:1,
                    colours:{
                        $map:{
                            input:"$colours",
                            as:'color',
                            in:{
                                value: "$$color._id",
                                label: "$$color.colourname",
                                id: "$$color._id",
                                color: "$$color.colourcode"
                            }
                        }
                    },
                    sizes:{
                        $map:{
                            input:"$sizes",
                            as:'size',
                            in:{
                                value: "$$size._id",
                                label: "$$size.size",
                                id: "$$size._id",
                                category: "$$size.category"
                            }
                        }
                    },
                    images:{
                        $map:{
                            input:"$images",
                            as:'image',
                            in:{
                                id: "$$image._id",
                                imgname: "$$image.imgname",
                                url: "$$image.url",
                                position:"$$image.position"
                            }
                        }
                    }
                }

            },
            {$sort:{createdAt:-1}},
            {$limit:5},
        ])

        res.status(200).json({
            ok:true,
            products:products.map((product)=>{
                product.productname = product.productname.slice(0,40);
                return product
            })
        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg:"Un error a ocurrido, intente nuevamente si este error persiste contacte a soporte"
        })
    }
}

const gethottestProducts = async (req=request, res=response)=>{
    const sessionId = req.headers['x-session-id'];
    const {uid} = req.body;
    
    if(!uid){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
        })
    }

    if(!bcrypt.compareSync(uid,sessionId)){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
        })
    }
    try{
        
        const products = await Product.aggregate([
            {$match:{state:true}},
            {$lookup:{from:'brands',localField:'pmarca',foreignField:'_id',as:'brand'}},
            {$lookup:{from:'departments',localField:'pdepartment',foreignField:'_id',as:'department'}},
            {$lookup:{from:'sections',localField:'psection',foreignField:'_id',as:'section'}},
            {$lookup:{from:'productcolours',localField:'_id',foreignField:'product',as:'pcolours',}},
            {$lookup:{from:'productsizes',localField:'_id',foreignField:'product',as:'psizes'}},
            {$lookup:{from:'colours',localField:'pcolours.colour',foreignField:'_id',as:'colours'}},
            {$lookup:{from:'sizes',localField:'psizes.size',foreignField:'_id',as:'sizes'}},
            {$lookup:{from:'images',localField:'_id',foreignField:'product',as:'images'}},
            {$unwind:'$brand'},
            {$unwind:'$department'},
            {$unwind:'$section'},
            {
                $project:{
                    _id:0,
                    id:'$_id',
                    productname:1,
                    description:1,
                    price:{$toDouble:"$price" },
                    brand:"$brand.brandname",
                    nclicks:{ $toDouble: "$nclicks" },
                    department:'$department.departmentname',
                    section:'$section.sectionname',
                    createdAt:1,
                    colours:{
                        $map:{
                            input:"$colours",
                            as:'color',
                            in:{
                                value: "$$color._id",
                                label: "$$color.colourname",
                                id: "$$color._id",
                                color: "$$color.colourcode"
                            }
                        }
                    },
                    sizes:{
                        $map:{
                            input:"$sizes",
                            as:'size',
                            in:{
                                value: "$$size._id",
                                label: "$$size.size",
                                id: "$$size._id",
                                category: "$$size.category"
                            }
                        }
                    },
                    images:{
                        $map:{
                            input:"$images",
                            as:'image',
                            in:{
                                id: "$$image._id",
                                imgname: "$$image.imgname",
                                url: "$$image.url",
                                position:"$$image.position"
                            }
                        }
                    }
                }

            },
            {$sort:{nclicks:-1}},
            {$limit:5},
        ])

        res.status(200).json({
            ok:true,
            products:products.map((product)=>{
                product.productname = product.productname.slice(0,32);
                return product
            })
        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg:"Un error a ocurrido, intente nuevamente si este error persiste contacte a soporte"
        })
    }
}



module.exports = {
    getProductAll,
    getProductLive, 
    getProductById,
    getLastestProducts,
    gethottestProducts,
}