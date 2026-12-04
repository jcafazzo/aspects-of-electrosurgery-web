-- ===== member 32 [script] name='' spec=0001
on exitFrame
  if soundbusy (1) then 
    go to frame 14
  else
    go to frame 20 
  end if
end if

end

-- ===== member 33 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[975,977,979],[974,976,978]
  updatestage
  go to frame 20
end

-- ===== member 40 [script] name='' spec=0003
on startMovie 
  global gUrology 
  if gUrology = 0 then
    set gUrology = 1
  else
    if gUrology = 2 then
      set gUrology = 2
    end if
  end if
  put gUrology into field  "gUrology"
  
  set the soundLevel to 5
  set the volume of sound 1 to 255
  set the volume of sound 2 to 0
  
  repeat with i = 14 to 16
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
  
  
  repeat with i = 46 to 48
    set the cursor of sprite (i) to [the number of member "pointer", the number of member "pointer mask"]
  end repeat
end

-- ===== member 41 [script] name='' spec=0001
on mouseDown
  puppetSprite 16,TRUE
  set the castNum of sprite 16 to 4
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 16 to 3
  updateStage
  puppetSprite 16,FALSE
end

on mouseUp
  puppetSound 0
  go "menu"
end

-- ===== member 42 [script] name='' spec=0001
on mouseDown
  puppetSprite 14,TRUE
  set the castNum of sprite 14 to 6
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 14 to 5
  updateStage
  puppetSprite 14,FALSE
end

on mouseUp
  puppetSound 0
  go "next"
end

-- ===== member 43 [script] name='' spec=0001
on mouseDown
  puppetSprite 15,TRUE
  set the castNum of sprite 15 to 2
  puppetSound  "CLICK.wav"
  updateStage
  
  repeat while the stillDown
    nothing
  end repeat
  set the castNum of sprite 15 to 1
  updateStage
  puppetSprite 15,FALSE
end

on mouseUp
  puppetSound 0
  go "last"
end

-- ===== member 44 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "Uro12"
end

-- ===== member 45 [script] name='' spec=0001
on exitFrame
  setUpSprites [46,47,48]
  animationRoll [46,47,48],[975,977,979],[974,976,978]
  updatestage
end

-- ===== member 46 [script] name='' spec=0003
on setUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, true
  end repeat
end

on endSetUpSprites spriteList
  repeat with n = 1 to count (spriteList)
    set thisSprite = getAt(spriteList,n)
    puppetSprite thisSprite, false
  end repeat
end

on roller spriteList,briteList,dullList,clickOnList
  repeat with n = 1 to count(spriteList)
    set thisSprite = getAt(spriteList,n)
    if rollOver(thisSprite) then
      set the member of sprite thisSprite = getAt(briteList,n)
    else
      set the member of sprite thisSprite = getAt(dullList,n)
    end if
    if thisSprite = the clickOn then 
      set the member of sprite thisSprite = getAt(clickOnList,n)
    end if
  end repeat
end
-- This handler is incidental to the example. 
-- It controls the highlighting in the button bar.
-- There are 3 lists. The first is a sprite list for the rollOver test. The second list are the cast members in their highlighted state. The third list are the unhighlighted cast members.
-- The handler sets a sprite to the highlighted cast member as the mouse rolls over it. If the sprite is clicked on it will stay hightlighted until another sprite is clicked on.

-- ===== member 47 [script] name='' spec=0003
on animationRoll spriteList,FirstList,SecondList
  repeat with SpriteSwitch = 1 to count(spriteList)
    set thisSprite = getAt(spriteList,SpriteSwitch)
    if rollOver(thisSprite) then
      set the member of sprite thisSprite = getAt(FirstList,SpriteSwitch)
    else
      set the member of sprite thisSprite = getAt(SecondList,SpriteSwitch)
    end if
  end repeat
end

-- ===== member 48 [script] name='' spec=0001
on exitFrame
  go to frame 1 of movie "plume"
end

-- ===== member 49 [script] name='' spec=0001
on exitFrame
   global gUrology 
  if gUrology = 1 then
    set gUrology = 2
  else
    if gUrology = 2 then
      set gUrology = 2
    end if
  end if
  put gUrology into field  "gUrology"
end

-- ===== member 50 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  updateStage
end

on mouseUp
  puppetSound 0
  go "last"
end

-- ===== member 51 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  updateStage
end

on mouseUp
  puppetSound 0
  go  "menu"
  abort
end

-- ===== member 52 [script] name='' spec=0001
on mouseDown
  puppet
  endsetUpSprites [46,47,48]
  puppetSound  "CLICK.wav"
  updateStage
  repeat while the stillDown
    nothing
  end repeat
  updateStage
end

on mouseUp
  puppetSound 0
  go "next"
end

-- ===== member 53 [script] name='' spec=0003
on puppet
  repeat with i = 1 to 48 
    set the puppet of sprite (i) to false
    updatestage
  end repeat
end

-- ===== member 54 [script] name='' spec=0001
on exitframe
  if the machineType = 256 then
    go to frame 125 of movie "menu"
  else
    go to frame 125 of movie "macmenu"
  end if
end

